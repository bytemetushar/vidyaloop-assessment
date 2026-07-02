import { applyReverseScoring } from './reverse-score';
import type { Band, Score, BandThresholds, AssessmentSchema, AnswerPayload } from '@/lib/types';

interface ResponseInput {
  value: number;
  reverseScored: boolean;
}

export function computeDimensionScore(
  responses: ResponseInput[],
  thresholds: BandThresholds = { low_max: 13, med_max: 22 }
): { rawScore: number; band: Band } {
  const rawScore = responses.reduce((sum, r) => {
    return sum + applyReverseScoring(r.value, r.reverseScored);
  }, 0);

  const band = getBand(rawScore, thresholds);

  return { rawScore, band };
}

export function getBand(rawScore: number, thresholds: BandThresholds): Band {
  if (rawScore <= thresholds.low_max) return 'low';
  if (rawScore <= thresholds.med_max) return 'medium';
  return 'high';
}

export function computeScoresLocally(
  assessment: AssessmentSchema,
  answers: AnswerPayload[]
): Score[] {
  const answerMap = new Map(answers.map((a) => [a.questionId, a.value]));

  return assessment.dimensions.map((dimension, index) => {
    const responses: ResponseInput[] = dimension.questions.map((q) => ({
      value: answerMap.get(q.id) || 3,
      reverseScored: q.reverse_scored,
    }));

    const { rawScore, band } = computeDimensionScore(responses, {
      low_max: dimension.low_max,
      med_max: dimension.med_max,
    });

    const answeredCount = dimension.questions.filter((q) => answerMap.has(q.id)).length;

    return {
      id: `score-${index}`,
      session_id: '',
      dimension_id: dimension.id,
      raw_score: rawScore,
      band,
      confidence: 1.0,
      questions_answered: answeredCount,
      created_at: new Date().toISOString(),
    };
  });
}
