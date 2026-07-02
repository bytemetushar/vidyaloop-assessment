import { NextResponse } from 'next/server';
import { getAssessment } from '@/lib/assessments/loader';

interface AdaptiveCheckBody {
  dimensionCode: string;
  anchorAnswers: { questionId: string; value: number }[];
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  const { assessmentId } = await params;
  const body: AdaptiveCheckBody = await request.json();

  const assessment = await getAssessment(assessmentId);

  if (!assessment) {
    return NextResponse.json(
      { error: 'Assessment not found' },
      { status: 404 }
    );
  }

  const dimension = assessment.dimensions.find((d) => d.code === body.dimensionCode);

  if (!dimension) {
    return NextResponse.json(
      { error: 'Dimension not found' },
      { status: 404 }
    );
  }

  function applyReverseScoring(value: number, reverseScored: boolean): number {
    return reverseScored ? 6 - value : value;
  }

  const { low_max, med_max } = dimension!;
  const anchorQuestions = dimension!.questions.filter((q) => q.is_anchor);

  const responses = body.anchorAnswers.map((answer) => {
    const question = anchorQuestions.find((q) => q.id === answer.questionId);
    return {
      value: answer.value,
      reverseScored: question?.reverse_scored || false,
    };
  });

  const provisionalScore = responses.reduce(
    (sum, r) => sum + applyReverseScoring(r.value, r.reverseScored),
    0
  );

  const lowBoundary = low_max + 0.5;
  const medBoundary = med_max + 0.5;
  const distFromLow = Math.abs(provisionalScore - lowBoundary);
  const distFromMed = Math.abs(provisionalScore - medBoundary);
  const boundaryDistance = Math.min(distFromLow, distFromMed);

  const confidence = Math.min(0.5 + boundaryDistance * 0.15, 0.98);
  const canResolveEarly = boundaryDistance > 2 && confidence >= 0.75;

  function getBand(score: number): string {
    if (score <= low_max) return 'low';
    if (score <= med_max) return 'medium';
    return 'high';
  }

  return NextResponse.json({
    canResolveEarly,
    provisionalScore,
    band: getBand(provisionalScore),
    confidence,
    serveRemaining: !canResolveEarly,
    remainingCount: dimension!.questions.filter((q) => !q.is_anchor).length,
  });
}
