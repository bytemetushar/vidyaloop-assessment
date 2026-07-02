import { NextResponse } from 'next/server';
import { PDA_ASSESSMENT } from '@/data/assessments/pda';
import { EBA_ASSESSMENT } from '@/data/assessments/eba';
import { computeScoresLocally } from '@/lib/scoring/engine';
import { generateFallbackReport } from '@/lib/reports/fallback';
import { callOpenAI } from '@/lib/openai/client';
import type { StudentInfo } from '@/lib/types';

const ASSESSMENTS: Record<string, typeof PDA_ASSESSMENT> = {
  pda: PDA_ASSESSMENT,
  eba: EBA_ASSESSMENT,
};

function getAgeGroup(age: number): string {
  if (age <= 12) return 'early teens (11-12 years old)';
  if (age <= 15) return 'mid teens (13-15 years old)';
  if (age <= 18) return 'late teens (16-18 years old)';
  return 'young adults (19-25 years old)';
}

function getAgeTone(age: number): string {
  if (age <= 12) {
    return 'Use warm, encouraging, and simple language. Reference their school life, friends, hobbies, and family. Be like a supportive teacher or mentor. Use examples they can relate to (classroom, playground, home).';
  }
  if (age <= 15) {
    return 'Use friendly and respectful language. Acknowledge their growing independence. Reference school challenges, friendships, extracurricular activities, and personal interests. Balance encouragement with constructive feedback.';
  }
  if (age <= 18) {
    return 'Use more mature and thoughtful language. Reference academic pressure, career exploration, relationships, independence, and self-discovery. Treat them as capable young adults while providing supportive guidance.';
  }
  return 'Use sophisticated and professional language. Reference higher education, career planning, adult relationships, personal growth, and life transitions. Provide insights that help them navigate young adulthood.';
}

function capitalizeBand(band: string): string {
  return band.charAt(0).toUpperCase() + band.slice(1);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  try {
    const { assessmentId } = await params;
    const body = await request.json();
    const { sessionId, answers, studentInfo, questions } = body;

    const assessment = ASSESSMENTS[assessmentId];
    if (!assessment) {
      return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
    }

    if (!studentInfo?.name || !studentInfo?.age) {
      return NextResponse.json({ error: 'Student information missing' }, { status: 400 });
    }

    // Compute scores using the existing scoring engine
    const scores = computeScoresLocally(assessment, answers);
    const apiKey = process.env.OPENAI_API_KEY;

    // Try AI report generation, fall back to template if it fails
    if (apiKey) {
      try {
        const ageGroup = getAgeGroup(studentInfo.age);
        const ageTone = getAgeTone(studentInfo.age);

        // Build the question-answer context for the AI
        const questionAnswerContext = assessment.dimensions.map((dim) => {
          const dimAnswers = answers.filter((a: { questionId: string }) => {
            return dim.questions.some((q) => q.id === a.questionId);
          });
          const dimQuestions = dim.questions.map((q) => {
            const answer = dimAnswers.find((a: { questionId: string }) => a.questionId === q.id);
            const questionText = questions?.[q.id] || q.text;
            return `  - "${questionText}" (answered: ${answer?.value || 'N/A'}/5)`;
          }).join('\n');
          return `Dimension: ${dim.name}\n${dimQuestions}`;
        }).join('\n\n');

        const scoreContext = scores.map((s) => {
          const dim = assessment.dimensions.find((d) => d.id === s.dimension_id);
          return `- ${dim?.name || 'Unknown'}: ${s.raw_score}/30 (${capitalizeBand(s.band)} band)`;
        }).join('\n');

        const systemPrompt = `You are Vidyaloop's expert assessment report writer. Your task is to generate a personalized, age-appropriate assessment report for a student.

## STUDENT PROFILE
- Name: ${studentInfo.name}
- Age: ${studentInfo.age} years old
- Age Group: ${ageGroup}
- Assessment: ${assessment.name}

## TONE AND LANGUAGE RULES
${ageTone}

## STRICT RULES
1. Output ONLY the report in the exact structure specified below. No preamble, no sign-off, no meta-commentary.
2. NEVER use emojis anywhere in the report.
3. NEVER add or remove sections. The structure is locked.
4. NEVER repeat the same opening sentence pattern.
5. NEVER use harsh, clinical, or diagnostic language. Tone must be encouraging and warm.
6. Each dimension's summary MUST be 100-150 words.
7. Each bullet point under Strengths, Challenges, and Action Steps must be 1-2 lines (15-30 words).
8. Questions and examples should be age-appropriate for a ${studentInfo.age} year old.
9. Reference specific questions the student answered to make the report feel personal.
10. Consider the student's age when providing advice - what works for a 12 year old differs from an 18 year old.

## ASSESSMENT SCORES
${scoreContext}

## QUESTION RESPONSES
${questionAnswerContext}

## OUTPUT STRUCTURE

For each of the 5 dimensions, output the following:

### [Dimension Name]

**Summary**
(100-150 words. Reference the student's specific responses. Acknowledge their strengths and frame growth areas as opportunities appropriate for their age.)

**Strengths**
- (Strength 1: Reference specific responses or patterns, 1-2 lines)
- (Strength 2: 1-2 lines)
- (Strength 3: 1-2 lines)

**Challenges**
- (Challenge 1: Frame as growth opportunity, age-appropriate, 1-2 lines)
- (Challenge 2: 1-2 lines)
- (Challenge 3: 1-2 lines)

**Improvement Advice**
(A warm paragraph with actionable advice suitable for a ${studentInfo.age} year old.)

**Action Steps**
- (Step 1: Specific and achievable for their age, 1-2 lines)
- (Step 2: 1-2 lines)
- (Step 3: 1-2 lines)

---

## OVERALL PERSONALITY SNAPSHOT

**Summary**
(150-200 words. Weave together insights from all dimensions into a coherent narrative. Reference the student by name. Make it feel personal and meaningful for their age.)

**Strongest Areas**
- (Area 1 with brief context)
- (Area 2 with brief context)

**Growth Areas**
- (Area 1 with brief context)
- (Area 2 with brief context)

**Recommended Focus**
- (Focus area with specific reasoning tied to their age and responses)

**Encouragement**
(A warm, genuine 2-3 sentence closing note that inspires the student. Reference something specific from their results.)`;

        const aiResult = await callOpenAI({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Generate a personalized assessment report for ${studentInfo.name}, a ${studentInfo.age} year old student. Analyze their responses and provide age-appropriate insights and recommendations.` },
          ],
          temperature: 0.7,
          max_tokens: 4000,
        });

        if (aiResult.error || !aiResult.content) {
          console.error('OpenAI error:', aiResult.error, aiResult.errorCode);
          throw new Error(aiResult.error || 'AI generation failed');
        }

        const content = aiResult.content;

        // Parse the AI-generated report into structured format
        const dimensionReports = scores.map((score) => {
          const dimension = assessment.dimensions.find((d) => d.id === score.dimension_id);
          const dimName = dimension?.name || 'Unknown';

          const dimRegex = new RegExp(`### ${dimName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\n\\n([\\s\\S]*?)(?=### |## OVERALL)`, 'i');
          const dimMatch = content.match(dimRegex);
          const dimContent = dimMatch ? dimMatch[1] : '';

          const summaryMatch = dimContent.match(/\*\*Summary\*\*\s*\n([\s\S]*?)(?=\*\*Strengths\*\*)/i);
          const strengthsMatch = dimContent.match(/\*\*Strengths\*\*\s*\n([\s\S]*?)(?=\*\*Challenges\*\*)/i);
          const challengesMatch = dimContent.match(/\*\*Challenges\*\*\s*\n([\s\S]*?)(?=\*\*Improvement Advice\*\*|\*\*Advice\*\*)/i);
          const adviceMatch = dimContent.match(/\*\*Improvement Advice\*\*\s*\n([\s\S]*?)(?=\*\*Action Steps\*\*)/i);
          const stepsMatch = dimContent.match(/\*\*Action Steps\*\*\s*\n([\s\S]*?)(?=---|\n---)/i);

          const extractBullets = (text: string): string[] => {
            if (!text) return [];
            return text.split('\n')
              .filter((line) => line.trim().startsWith('-'))
              .map((line) => line.replace(/^-\s*/, '').trim())
              .filter((line) => line.length > 0);
          };

          return {
            name: dimName,
            code: dimension?.code || '',
            band: score.band,
            raw_score: score.raw_score,
            summary: summaryMatch?.[1]?.trim() || `Performance in ${dimName} for a ${studentInfo.age} year old.`,
            strengths: extractBullets(strengthsMatch?.[1] || ''),
            challenges: extractBullets(challengesMatch?.[1] || ''),
            advice: adviceMatch?.[1]?.trim() || '',
            action_steps: extractBullets(stepsMatch?.[1] || ''),
          };
        });

        const overallMatch = content.match(/## OVERALL PERSONALITY SNAPSHOT\s*\n([\s\S]*?)$/i);
        const overallContent = overallMatch ? overallMatch[1] : '';

        const overallSummaryMatch = overallContent.match(/\*\*Summary\*\*\s*\n([\s\S]*?)(?=\*\*Strongest)/i);
        const strongestMatch = overallContent.match(/\*\*Strongest Areas\*\*\s*\n([\s\S]*?)(?=\*\*Growth)/i);
        const growthMatch = overallContent.match(/\*\*Growth Areas\*\*\s*\n([\s\S]*?)(?=\*\*Recommended)/i);
        const focusMatch = overallContent.match(/\*\*Recommended Focus\*\*\s*\n([\s\S]*?)(?=\*\*Encouragement)/i);
        const encouragementMatch = overallContent.match(/\*\*Encouragement\*\*\s*\n([\s\S]*?)$/i);

        const extractBullets = (text: string): string[] => {
          if (!text) return [];
          return text.split('\n')
            .filter((line) => line.trim().startsWith('-'))
            .map((line) => line.replace(/^-\s*/, '').trim())
            .filter((line) => line.length > 0);
        };

        const sortedByScore = [...scores].sort((a, b) => b.raw_score - a.raw_score);
        const strongestAreas = sortedByScore.slice(0, 2).map((s) => {
          const dim = assessment.dimensions.find((d) => d.id === s.dimension_id);
          return dim?.name || 'Unknown';
        });
        const growthAreas = sortedByScore.slice(-2).map((s) => {
          const dim = assessment.dimensions.find((d) => d.id === s.dimension_id);
          return dim?.name || 'Unknown';
        });

        const overall = {
          summary: overallSummaryMatch?.[1]?.trim() || `Overview of ${studentInfo.name}'s assessment results.`,
          strongest_areas: extractBullets(strongestMatch?.[1] || '').length > 0 ? extractBullets(strongestMatch?.[1] || '') : strongestAreas,
          growth_areas: extractBullets(growthMatch?.[1] || '').length > 0 ? extractBullets(growthMatch?.[1] || '') : growthAreas,
          recommended_focus: extractBullets(focusMatch?.[1] || '').length > 0 ? extractBullets(focusMatch?.[1] || '').slice(0, 1) : growthAreas.slice(0, 1),
          encouragement: encouragementMatch?.[1]?.trim() || `Keep growing, ${studentInfo.name}! You have great potential.`,
        };

        const report = {
          assessment_code: assessment.code,
          student_name: studentInfo.name,
          school_name: null,
          track: 'senior' as const,
          age: studentInfo.age,
          generated_at: new Date().toISOString(),
          dimensions: dimensionReports,
          overall,
          cross_dimension_insight: null,
        };

        return NextResponse.json({
          report,
          model: 'gpt-4o-mini',
          generationAttempts: 1,
          latencyMs: 0,
        });
      } catch (aiError) {
        console.log('AI report generation failed, using fallback:', aiError);
        // Fall through to fallback report
      }
    }

    // Fallback: Use template-based report
    const studentInfoObj: StudentInfo = {
      id: 'ai-user',
      name: studentInfo.name,
      school_name: null,
    };

    const report = generateFallbackReport(scores, assessment, studentInfoObj, 'senior');

    // Add age to the report
    const reportWithAge = {
      ...report,
      age: studentInfo.age,
    };

    return NextResponse.json({
      report: reportWithAge,
      model: 'fallback-template',
      generationAttempts: 1,
      latencyMs: 0,
    });
  } catch (error) {
    console.error('Analyze route error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
