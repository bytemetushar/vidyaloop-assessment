import type { AssessmentSchema } from '@/lib/types';

export function isAssessmentSchema(data: unknown): data is AssessmentSchema {
  if (typeof data !== 'object' || data === null) return false;
  const obj = data as Record<string, unknown>;

  if (typeof obj.id !== 'string') return false;
  if (typeof obj.code !== 'string') return false;
  if (obj.code !== 'pda' && obj.code !== 'eba') return false;
  if (typeof obj.name !== 'string') return false;
  if (typeof obj.version !== 'string') return false;
  if (!Array.isArray(obj.dimensions)) return false;
  if (obj.dimensions.length !== 5) return false;

  for (const dim of obj.dimensions) {
    if (typeof dim.id !== 'string') return false;
    if (typeof dim.code !== 'string') return false;
    if (typeof dim.name !== 'string') return false;
    if (typeof dim.display_order !== 'number') return false;
    if (typeof dim.low_max !== 'number') return false;
    if (typeof dim.med_max !== 'number') return false;
    if (!Array.isArray(dim.questions)) return false;
    if (dim.questions.length !== 6) return false;

    for (const q of dim.questions) {
      if (typeof q.id !== 'string') return false;
      if (typeof q.text !== 'string') return false;
      if (typeof q.display_order !== 'number') return false;
      if (typeof q.reverse_scored !== 'boolean') return false;
      if (typeof q.is_anchor !== 'boolean') return false;
    }
  }

  return true;
}
