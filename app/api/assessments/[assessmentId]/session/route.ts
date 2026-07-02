import { NextResponse } from 'next/server';
import { PDA_ASSESSMENT } from '@/data/assessments/pda';
import { EBA_ASSESSMENT } from '@/data/assessments/eba';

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

export async function POST(
  request: Request,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  try {
    const { assessmentId } = await params;
    const assessment = ASSESSMENTS[assessmentId];

    if (!assessment) {
      return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
    }

    return NextResponse.json({
      sessionId: generateId(),
      assessment: {
        code: assessment.code,
        name: assessment.name,
        dimensions: assessment.dimensions,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
