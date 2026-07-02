import { NextResponse } from 'next/server';
import { PDA_ASSESSMENT } from '@/data/assessments/pda';
import { EBA_ASSESSMENT } from '@/data/assessments/eba';
import { computeScoresLocally } from '@/lib/scoring/engine';
import { generateReport } from '@/lib/reports/generator';
import type { AnswerPayload } from '@/lib/types';

const ASSESSMENTS: Record<string, typeof PDA_ASSESSMENT> = {
  pda: PDA_ASSESSMENT,
  eba: EBA_ASSESSMENT,
};

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  try {
    const { assessmentId } = await params;
    const body = await request.json();
    const assessment = ASSESSMENTS[assessmentId];

    if (!assessment) {
      return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
    }

    const allQuestionIds = assessment.dimensions.flatMap((d) => d.questions.map((q) => q.id));
    const answeredIds = new Set(body.answers.map((a: AnswerPayload) => a.questionId));
    const missing = allQuestionIds.filter((id) => !answeredIds.has(id));

    if (missing.length > 0) {
      return NextResponse.json({ error: `Missing ${missing.length} answers` }, { status: 400 });
    }

    const scores = computeScoresLocally(assessment, body.answers);

    let report = null;
    try {
      const studentInfo = body.studentInfo || { id: 'demo', name: 'Demo Student', school_name: null };
      const result = await generateReport(
        scores.map((s) => ({ ...s, session_id: body.sessionId })),
        assessment,
        studentInfo,
        'senior',
        body.sessionId
      );
      report = result.report;
    } catch (e) {
      console.error('Report generation failed:', e);
    }

    return NextResponse.json({
      sessionId: body.sessionId,
      scores: scores.map((s) => ({ dimensionId: s.dimension_id, rawScore: s.raw_score, band: s.band })),
      report,
      completed: true,
    });
  } catch (e) {
    console.error('Submit route error:', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
