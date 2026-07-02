import type { Band } from '@/lib/types';

export interface PatternRule {
  code: string;
  title: string;
  description: string;
  conditions: PatternCondition[];
  source_dimensions: string[];
}

export interface PatternCondition {
  assessmentCode: string;
  dimensionCode: string;
  band: Band;
}

export const PATTERN_RULES: PatternRule[] = [
  {
    code: 'self_aware_but_holding_back',
    title: 'Self-Aware but Holding Back',
    description: 'You have strong self-awareness but may not always express yourself confidently. This means you understand yourself well — now it is about trusting that understanding enough to share it with others.',
    conditions: [
      { assessmentCode: 'pda', dimensionCode: 'self_awareness', band: 'high' },
      { assessmentCode: 'pda', dimensionCode: 'confidence', band: 'low' },
    ],
    source_dimensions: ['Self-Awareness', 'Confidence & Expression'],
  },
  {
    code: 'ambitious_at_risk_of_burnout',
    title: 'Ambitious but At Risk of Burnout',
    description: 'You have strong drive and motivation, but your stress handling may need attention. Your ambition is a genuine strength — just make sure you are also taking care of yourself along the way.',
    conditions: [
      { assessmentCode: 'pda', dimensionCode: 'drive', band: 'high' },
      { assessmentCode: 'eba', dimensionCode: 'stress_handling', band: 'low' },
    ],
    source_dimensions: ['Drive & Future Orientation', 'Stress Handling'],
  },
  {
    code: 'emotionally_resilient_but_isolated',
    title: 'Resilient but Emotionally Isolated',
    description: 'You handle stress and recover from setbacks well, but may struggle with connecting emotionally to others. Your resilience is impressive — consider also building deeper emotional connections.',
    conditions: [
      { assessmentCode: 'eba', dimensionCode: 'resilience', band: 'high' },
      { assessmentCode: 'eba', dimensionCode: 'social_comfort', band: 'low' },
    ],
    source_dimensions: ['Resilience & Recovery', 'Social & Emotional Comfort'],
  },
  {
    code: 'confident_but_impulsive',
    title: 'Confident but Impulsive',
    description: 'You express yourself with confidence, which is wonderful. Pausing to reflect before decisions could help you make even better choices.',
    conditions: [
      { assessmentCode: 'pda', dimensionCode: 'confidence', band: 'high' },
      { assessmentCode: 'pda', dimensionCode: 'decision_making', band: 'low' },
    ],
    source_dimensions: ['Confidence & Expression', 'Decision-Making Style'],
  },
  {
    code: 'emotionally_aware_but_struggling_to_regulate',
    title: 'Aware but Struggling to Regulate',
    description: 'You understand your emotions well, but controlling them in the moment can be challenging. This awareness is the foundation — now practice the techniques that help you respond rather than react.',
    conditions: [
      { assessmentCode: 'eba', dimensionCode: 'emotional_awareness', band: 'high' },
      { assessmentCode: 'eba', dimensionCode: 'emotional_regulation', band: 'low' },
    ],
    source_dimensions: ['Emotional Awareness', 'Emotional Regulation'],
  },
  {
    code: 'well_balanced_high_performer',
    title: 'Well-Balanced High Performer',
    description: 'You are performing strongly across multiple areas. Keep nurturing your strengths while staying open to new challenges and growth opportunities.',
    conditions: [
      { assessmentCode: 'pda', dimensionCode: 'confidence', band: 'high' },
      { assessmentCode: 'pda', dimensionCode: 'self_awareness', band: 'high' },
      { assessmentCode: 'pda', dimensionCode: 'emotional_balance', band: 'high' },
    ],
    source_dimensions: ['Confidence & Expression', 'Self-Awareness', 'Emotional Balance'],
  },
  {
    code: 'stress_sensitive_overachiever',
    title: 'Stress-Sensitive Overachiever',
    description: 'You have high drive and expectations for yourself, but stress and emotional regulation may need more attention. Balance your ambition with self-care practices.',
    conditions: [
      { assessmentCode: 'pda', dimensionCode: 'drive', band: 'high' },
      { assessmentCode: 'eba', dimensionCode: 'emotional_regulation', band: 'low' },
    ],
    source_dimensions: ['Drive & Future Orientation', 'Emotional Regulation'],
  },
  {
    code: 'empathetic_underperformer',
    title: 'Empathetic with Untapped Potential',
    description: 'You have strong emotional awareness and social comfort, but may not yet be channeling these into decision-making and drive. Your empathy is a gift — now use it to guide your goals.',
    conditions: [
      { assessmentCode: 'eba', dimensionCode: 'emotional_awareness', band: 'high' },
      { assessmentCode: 'pda', dimensionCode: 'drive', band: 'low' },
    ],
    source_dimensions: ['Emotional Awareness', 'Drive & Future Orientation'],
  },
];

export function findMatchingPatterns(
  scores: { assessmentCode: string; dimensionCode: string; band: Band }[]
): PatternRule[] {
  const matches: PatternRule[] = [];

  for (const rule of PATTERN_RULES) {
    const allConditionsMet = rule.conditions.every((condition) =>
      scores.some(
        (s) =>
          s.assessmentCode === condition.assessmentCode &&
          s.dimensionCode === condition.dimensionCode &&
          s.band === condition.band
      )
    );

    if (allConditionsMet) {
      matches.push(rule);
    }
  }

  return matches;
}
