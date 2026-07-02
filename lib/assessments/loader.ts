import type { AssessmentSchema } from '@/lib/types';
import { PDA_ASSESSMENT } from '@/data/assessments/pda';
import { EBA_ASSESSMENT } from '@/data/assessments/eba';

const STATIC_ASSESSMENTS: Record<string, AssessmentSchema> = {
  pda: PDA_ASSESSMENT,
  eba: EBA_ASSESSMENT,
};

export async function getAssessment(code: string): Promise<AssessmentSchema | null> {
  return STATIC_ASSESSMENTS[code] || null;
}

export function getCachedAssessment(code: string): AssessmentSchema | null {
  return STATIC_ASSESSMENTS[code] || null;
}
