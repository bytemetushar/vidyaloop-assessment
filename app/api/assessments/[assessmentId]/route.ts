import { NextResponse } from 'next/server';
import { getAssessment } from '@/lib/assessments/loader';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  const { assessmentId } = await params;

  const assessment = await getAssessment(assessmentId);

  if (!assessment) {
    return NextResponse.json(
      { error: 'Assessment not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    id: assessment.id,
    code: assessment.code,
    name: assessment.name,
    version: assessment.version,
    dimensions: assessment.dimensions.map((d) => ({
      id: d.id,
      code: d.code,
      name: d.name,
      questionCount: d.questions.length,
    })),
    totalQuestions: assessment.dimensions.reduce((sum, d) => sum + d.questions.length, 0),
  });
}
