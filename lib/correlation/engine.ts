import { createServerClient } from '@/lib/supabase/server';
import { findMatchingPatterns, type PatternRule } from './patterns';
import type { Band, Score, AssessmentSchema, CorrelationNarrative } from '@/lib/types';

interface ScoreWithMeta {
  assessmentCode: string;
  dimensionCode: string;
  band: Band;
  rawScore: number;
  sessionId: string;
}

export async function detectPatterns(studentId: string): Promise<CorrelationNarrative[]> {
  const supabase = await createServerClient();

  const { data: sessions, error: sessionsError } = await supabase
    .from('sessions')
    .select('id, assessment_id, status')
    .eq('student_id', studentId)
    .eq('status', 'completed');

  if (sessionsError || !sessions || sessions.length === 0) {
    return [];
  }

  const sessionIds = sessions.map((s) => s.id);

  const { data: scores, error: scoresError } = await supabase
    .from('scores')
    .select('session_id, dimension_id, raw_score, band')
    .in('session_id', sessionIds);

  if (scoresError || !scores) {
    return [];
  }

  const { data: dimensions, error: dimensionsError } = await supabase
    .from('dimensions')
    .select('id, code, assessment_id');

  if (dimensionsError || !dimensions) {
    return [];
  }

  const { data: assessments, error: assessmentsError } = await supabase
    .from('assessments')
    .select('id, code');

  if (assessmentsError || !assessments) {
    return [];
  }

  const assessmentMap = new Map(assessments.map((a) => [a.id, a.code]));
  const dimensionMap = new Map(dimensions.map((d) => [d.id, d]));

  const scoresWithMeta: ScoreWithMeta[] = [];

  for (const score of scores) {
    const dimension = dimensionMap.get(score.dimension_id);
    if (!dimension) continue;

    const assessmentCode = assessmentMap.get(dimension.assessment_id);
    if (!assessmentCode) continue;

    scoresWithMeta.push({
      assessmentCode,
      dimensionCode: dimension.code,
      band: score.band as Band,
      rawScore: score.raw_score,
      sessionId: score.session_id,
    });
  }

  const latestScores = getLatestScores(scoresWithMeta);

  const matchingPatterns = findMatchingPatterns(latestScores);

  const insights: CorrelationNarrative[] = matchingPatterns.map((pattern) => ({
    pattern_code: pattern.code,
    title: pattern.title,
    description: pattern.description,
    source_dimensions: pattern.source_dimensions,
  }));

  return insights;
}

function getLatestScores(scores: ScoreWithMeta[]): ScoreWithMeta[] {
  const latestByDimension = new Map<string, ScoreWithMeta>();

  for (const score of scores) {
    const key = `${score.assessmentCode}-${score.dimensionCode}`;
    const existing = latestByDimension.get(key);
    if (!existing || score.sessionId > existing.sessionId) {
      latestByDimension.set(key, score);
    }
  }

  return Array.from(latestByDimension.values());
}

export async function detectLongitudinalChanges(
  studentId: string
): Promise<{ dimensionCode: string; assessmentCode: string; changes: { from: string; to: string; rawScoreFrom: number; rawScoreTo: number } }[]> {
  const supabase = await createServerClient();

  const { data: sessions } = await supabase
    .from('sessions')
    .select('id, assessment_id, completed_at')
    .eq('student_id', studentId)
    .eq('status', 'completed')
    .order('completed_at', { ascending: true });

  if (!sessions || sessions.length < 2) {
    return [];
  }

  const sessionIds = sessions.map((s) => s.id);

  const { data: scores } = await supabase
    .from('scores')
    .select('session_id, dimension_id, raw_score, band')
    .in('session_id', sessionIds)
    .order('session_id');

  if (!scores) return [];

  const { data: dimensions } = await supabase
    .from('dimensions')
    .select('id, code, assessment_id');

  const { data: assessments } = await supabase
    .from('assessments')
    .select('id, code');

  if (!dimensions || !assessments) return [];

  const assessmentMap = new Map(assessments.map((a) => [a.id, a.code]));
  const dimensionMap = new Map(dimensions.map((d) => [d.id, d]));

  const changes: { dimensionCode: string; assessmentCode: string; changes: { from: string; to: string; rawScoreFrom: number; rawScoreTo: number } }[] = [];

  const sessionMap = new Map(sessions.map((s) => [s.id, s]));

  for (const dim of dimensions) {
    const dimScores = scores
      .filter((s) => s.dimension_id === dim.id)
      .sort((a, b) => {
        const sessionA = sessionMap.get(a.session_id);
        const sessionB = sessionMap.get(b.session_id);
        return (sessionA?.completed_at || '').localeCompare(sessionB?.completed_at || '');
      });

    if (dimScores.length < 2) continue;

    const first = dimScores[0];
    const last = dimScores[dimScores.length - 1];

    const scoreDiff = Math.abs(last.raw_score - first.raw_score);

    if (scoreDiff >= 3) {
      const assessmentCode = assessmentMap.get(dim.assessment_id);
      if (!assessmentCode) continue;

      changes.push({
        dimensionCode: dim.code,
        assessmentCode,
        changes: {
          from: first.band,
          to: last.band,
          rawScoreFrom: first.raw_score,
          rawScoreTo: last.raw_score,
        },
      });
    }
  }

  return changes;
}
