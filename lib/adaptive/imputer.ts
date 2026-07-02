import type { Response as ResponseRecord } from '@/lib/types';

export interface ImputationResult {
  imputedValues: number[];
  confidence: number;
}

export function imputeSkippedQuestions(
  anchorResponses: ResponseRecord[],
  provisionalScore: number,
  skippedCount: number
): ImputationResult {
  if (skippedCount === 0) {
    return { imputedValues: [], confidence: 1.0 };
  }

  const anchorValues = anchorResponses.map((r) => r.value);
  const mean = anchorValues.reduce((sum, v) => sum + v, 0) / anchorValues.length;

  const variance = anchorValues.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / anchorValues.length;
  const stdDev = Math.sqrt(variance);

  const imputedValues: number[] = [];
  for (let i = 0; i < skippedCount; i++) {
    const imputed = Math.round(Math.max(1, Math.min(5, mean + (Math.random() - 0.5) * stdDev)));
    imputedValues.push(imputed);
  }

  const confidence = Math.max(0.5, 0.9 - stdDev * 0.1 - skippedCount * 0.05);

  return { imputedValues, confidence };
}
