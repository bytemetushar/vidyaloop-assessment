import type { QuestionSchema, DimensionSchema, BandThresholds } from '@/lib/types';

export interface AnchorResult {
  canResolveEarly: boolean;
  provisionalScore: number;
  band: string;
  confidence: number;
}

export function getAnchorQuestions(dimension: DimensionSchema): QuestionSchema[] {
  return dimension.questions.filter((q) => q.is_anchor).slice(0, 3);
}

export function getRemainingQuestions(dimension: DimensionSchema): QuestionSchema[] {
  return dimension.questions.filter((q) => !q.is_anchor);
}

function applyReverseScoring(value: number, reverseScored: boolean): number {
  return reverseScored ? 6 - value : value;
}

function getBand(score: number, thresholds: BandThresholds): string {
  if (score <= thresholds.low_max) return 'low';
  if (score <= thresholds.med_max) return 'medium';
  return 'high';
}

function distanceFromBoundary(score: number, thresholds: BandThresholds): number {
  const lowBoundary = thresholds.low_max + 0.5;
  const medBoundary = thresholds.med_max + 0.5;

  const distFromLow = Math.abs(score - lowBoundary);
  const distFromMed = Math.abs(score - medBoundary);

  return Math.min(distFromLow, distFromMed);
}

export function evaluateAnchorResponses(
  anchorResponses: { value: number; reverseScored: boolean }[],
  thresholds: BandThresholds
): AnchorResult {
  const provisionalScore = anchorResponses.reduce(
    (sum, r) => sum + applyReverseScoring(r.value, r.reverseScored),
    0
  );

  const band = getBand(provisionalScore, thresholds);

  const boundaryDistance = distanceFromBoundary(provisionalScore, thresholds);

  const confidence = Math.min(0.5 + boundaryDistance * 0.15, 0.98);

  const canResolveEarly = boundaryDistance > 2 && confidence >= 0.75;

  return {
    canResolveEarly,
    provisionalScore,
    band,
    confidence,
  };
}
