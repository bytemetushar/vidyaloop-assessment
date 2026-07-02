import type { AssessmentCode, Band, Track, CorrelationNarrative } from '@/lib/types';

export interface DimensionReport {
  name: string;
  code: string;
  band: Band;
  raw_score: number;
  summary: string;
  strengths: string[];
  challenges: string[];
  advice: string;
  action_steps: string[];
}

export interface OverallSnapshot {
  summary: string;
  strongest_areas: string[];
  growth_areas: string[];
  recommended_focus: string[];
  encouragement: string;
}

export interface ReportStructuredJSON {
  assessment_code: AssessmentCode;
  student_name: string;
  school_name: string | null;
  track: Track;
  age?: number;
  generated_at: string;
  dimensions: DimensionReport[];
  overall: OverallSnapshot;
  cross_dimension_insight: CorrelationNarrative | null;
}

export interface ReportLogicBlock {
  summary: string;
  strengths: string[];
  challenges: string[];
  advice: string;
  action_steps: string[];
}

export interface DimensionLogic {
  [key: string]: ReportLogicBlock;
}

export interface ReportLogic {
  [dimensionCode: string]: DimensionLogic;
}
