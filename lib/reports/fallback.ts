import type { ReportStructuredJSON, DimensionReport, OverallSnapshot } from './types';
import type { AssessmentSchema, Score, StudentInfo, Track, Band } from '@/lib/types';
import { PDA_REPORT_LOGIC, PDA_OVERALL_LOGIC } from '@/data/reports/pda-logic';
import { EBA_REPORT_LOGIC, EBA_OVERALL_LOGIC } from '@/data/reports/eba-logic';

function getLogicForAssessment(assessmentCode: string) {
  if (assessmentCode === 'eba') {
    return { dimensions: EBA_REPORT_LOGIC, overall: EBA_OVERALL_LOGIC };
  }
  return { dimensions: PDA_REPORT_LOGIC, overall: PDA_OVERALL_LOGIC };
}

function formatDimensionName(code: string): string {
  return code
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function generateFallbackReport(
  scores: Score[],
  assessment: AssessmentSchema,
  studentInfo: StudentInfo,
  track: Track
): ReportStructuredJSON {
  const logic = getLogicForAssessment(assessment.code);

  const dimensionReports: DimensionReport[] = scores.map((score) => {
    const dimension = assessment.dimensions.find((d) => d.id === score.dimension_id);
    if (!dimension) {
      throw new Error(`Dimension not found for score: ${score.dimension_id}`);
    }

    const bandLogic = logic.dimensions[dimension.code]?.[score.band];
    if (!bandLogic) {
      throw new Error(`No logic found for dimension ${dimension.code} band ${score.band}`);
    }

    return {
      name: dimension.name,
      code: dimension.code,
      band: score.band,
      raw_score: score.raw_score,
      summary: bandLogic.summary,
      strengths: bandLogic.strengths,
      challenges: bandLogic.challenges,
      advice: bandLogic.advice,
      action_steps: bandLogic.action_steps,
    };
  });

  const strongestDimensions = [...dimensionReports]
    .sort((a, b) => b.raw_score - a.raw_score)
    .slice(0, 2)
    .map((d) => d.name);

  const growthDimensions = [...dimensionReports]
    .sort((a, b) => a.raw_score - b.raw_score)
    .slice(0, 2)
    .map((d) => d.name);

  const overall: OverallSnapshot = {
    summary: logic.overall.summary,
    strongest_areas: strongestDimensions,
    growth_areas: growthDimensions,
    recommended_focus: growthDimensions.slice(0, 1),
    encouragement: logic.overall.encouragement,
  };

  return {
    assessment_code: assessment.code,
    student_name: studentInfo.name,
    school_name: studentInfo.school_name,
    track,
    generated_at: new Date().toISOString(),
    dimensions: dimensionReports,
    overall,
    cross_dimension_insight: null,
  };
}
