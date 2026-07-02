import { NextResponse } from 'next/server';
import { PDA_ASSESSMENT } from '@/data/assessments/pda';
import { EBA_ASSESSMENT } from '@/data/assessments/eba';
import { callOpenAI } from '@/lib/openai/client';

const ASSESSMENTS: Record<string, typeof PDA_ASSESSMENT> = {
  pda: PDA_ASSESSMENT,
  eba: EBA_ASSESSMENT,
};

function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getAgeGroup(age: number): string {
  if (age <= 12) return 'early teens (11-12 years old)';
  if (age <= 15) return 'mid teens (13-15 years old)';
  if (age <= 18) return 'late teens (16-18 years old)';
  return 'young adults (19-25 years old)';
}

function getAgeDescription(age: number): string {
  if (age <= 12) {
    return 'The student is in early adolescence. Use simple, relatable language. Reference school life, friendships, family relationships, and hobbies. Avoid complex abstract concepts. Questions should feel like conversations about their daily experiences.';
  }
  if (age <= 15) {
    return 'The student is in mid-adolescence. Use age-appropriate language that acknowledges their growing independence. Reference school challenges, peer pressure, identity exploration, and emerging responsibilities. Balance simplicity with respect for their intelligence.';
  }
  if (age <= 18) {
    return 'The student is in late adolescence approaching adulthood. Use more mature language. Reference academic pressure, career thoughts, relationships, independence, and self-discovery. Acknowledge their growing autonomy while recognizing they still need guidance.';
  }
  return 'The student is a young adult. Use sophisticated but approachable language. Reference higher education, career planning, adult relationships, financial independence, and life transitions. Treat them as emerging adults with growing responsibilities.';
}

function getLikertOptions(age: number): string[] {
  if (age <= 12) {
    return [
      'Not at all like me',
      'A little like me',
      'Somewhat like me',
      'Mostly like me',
      'Exactly like me',
    ];
  }
  return [
    'Strongly Disagree',
    'Disagree',
    'Neutral',
    'Agree',
    'Strongly Agree',
  ];
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  try {
    const { assessmentId } = await params;
    const body = await request.json();
    const { name, age } = body;

    if (!name || !age || age < 10 || age > 25) {
      return NextResponse.json({ error: 'Invalid name or age' }, { status: 400 });
    }

    const assessment = ASSESSMENTS[assessmentId];
    if (!assessment) {
      return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
    }

    const likertOptions = getLikertOptions(age);
    const apiKey = process.env.OPENAI_API_KEY;

    // Try AI question generation, fall back to static if it fails
    if (apiKey) {
      try {
        const ageGroup = getAgeGroup(age);
        const ageDesc = getAgeDescription(age);

        const dimensionDetails = assessment.dimensions.map((d) => {
          return `Dimension: ${d.name} (code: ${d.code})\nDescription: ${d.name === 'Confidence & Expression' ? 'How comfortable the student is expressing themselves and speaking up' :
            d.name === 'Self-Awareness' ? 'How well the student understands their own feelings, strengths, and weaknesses' :
            d.name === 'Decision-Making Style' ? 'How the student approaches making choices and decisions' :
            d.name === 'Emotional Balance' ? 'How well the student manages their emotions under different situations' :
            d.name === 'Drive & Future Orientation' ? 'The student\'s motivation, goal-setting, and ambition for the future' :
            d.name === 'Stress Handling' ? 'How the student copes with and manages stress' :
            d.name === 'Emotional Regulation' ? 'How well the student controls and expresses emotions appropriately' :
            d.name === 'Resilience & Recovery' ? 'How the student bounces back from setbacks and challenges' :
            d.name === 'Emotional Awareness' ? 'How well the student recognizes and understands their own emotions' :
            'How comfortable the student is in social and emotional situations'}`;
        }).join('\n\n');

        const systemPrompt = `You are an expert psychometric assessment question designer for students. Your task is to generate age-appropriate assessment questions.

## RULES:
1. Generate exactly 6 questions per dimension (5 dimensions = 30 questions total)
2. Questions MUST be appropriate for ${ageGroup}
3. Use language that a ${age} year old can easily understand
4. Each question should be a statement that the student rates on a 1-5 scale
5. Questions should be clear, unambiguous, and culturally neutral
6. Mix positively worded and negatively worded questions (some questions should be reverse-scored)
7. Questions should be relatable to the student's life context
8. Avoid leading questions or double-barreled questions
9. Each question should measure ONE specific aspect of the dimension

## AGE CONTEXT:
${ageDesc}

## ASSESSMENT TYPE: ${assessment.name}

## DIMENSIONS:
${dimensionDetails}

## LIKERT SCALE OPTIONS (for reference):
${likertOptions.join(', ')}

## OUTPUT FORMAT:
Return a valid JSON object with this exact structure:
{
  "dimensions": [
    {
      "code": "dimension_code",
      "name": "Dimension Name",
      "questions": [
        {
          "id": "q001",
          "text": "Question text here",
          "display_order": 1,
          "reverse_scored": false,
          "is_anchor": true
        }
      ]
    }
  ]
}

For each dimension:
- Generate exactly 6 questions
- Mark 3 questions as is_anchor: true (these will be shown first)
- Mark 3 questions as is_anchor: false
- Make 2-3 questions reverse_scored: true (negatively worded)
- Use sequential IDs: q001-q006 for first dimension, q007-q012 for second, etc.

Return ONLY the JSON object, no additional text.`;

        const aiResult = await callOpenAI({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Generate age-appropriate assessment questions for a ${age} year old student named ${name}. The assessment is: ${assessment.name}. Return only valid JSON.` },
          ],
          temperature: 0.7,
          max_tokens: 4000,
        });

        if (aiResult.error || !aiResult.content) {
          console.error('OpenAI error:', aiResult.error, aiResult.errorCode);
          throw new Error(aiResult.error || 'AI generation failed');
        }

        const content = aiResult.content;

        let generatedQuestions;
        try {
          const jsonMatch = content.match(/\{[\s\S]*\}/);
          if (!jsonMatch) {
            throw new Error('No JSON found in response');
          }
          generatedQuestions = JSON.parse(jsonMatch[0]);
        } catch {
          console.error('Failed to parse AI response:', content);
          throw new Error('Failed to parse AI response');
        }

        const mergedDimensions = assessment.dimensions.map((originalDim, dimIndex) => {
          const generated = generatedQuestions.dimensions?.[dimIndex];
          if (!generated || !generated.questions || generated.questions.length !== 6) {
            return originalDim;
          }

          return {
            ...originalDim,
            questions: generated.questions.map((q: { id?: string; text: string; display_order?: number; reverse_scored?: boolean; is_anchor?: boolean }, qIndex: number) => ({
              id: `ai-${assessmentId}-${dimIndex}-${qIndex}`,
              text: q.text,
              display_order: q.display_order || qIndex + 1,
              reverse_scored: q.reverse_scored || false,
              is_anchor: q.is_anchor || false,
            })),
          };
        });

        return NextResponse.json({
          sessionId: generateId(),
          assessment: {
            id: assessment.id,
            code: assessment.code,
            name: assessment.name,
            version: assessment.version,
            dimensions: mergedDimensions,
          },
          studentInfo: { name, age },
          likertOptions,
          generated: true,
        });
      } catch (aiError) {
        console.log('AI question generation failed, using static questions:', aiError);
        // Fall through to static questions
      }
    }

    // Fallback: Use static questions with custom likert options
    return NextResponse.json({
      sessionId: generateId(),
      assessment: {
        id: assessment.id,
        code: assessment.code,
        name: assessment.name,
        version: assessment.version,
        dimensions: assessment.dimensions,
      },
      studentInfo: { name, age },
      likertOptions,
      generated: false,
    });
  } catch (error) {
    console.error('Generate questions error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
