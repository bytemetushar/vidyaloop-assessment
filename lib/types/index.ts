export type AssessmentCode = 'pda' | 'eba';
export type Band = 'low' | 'medium' | 'high';
export type SessionStatus = 'in_progress' | 'completed' | 'abandoned';
export type Track = 'senior' | 'junior';
export type ValidationStatus = 'pending' | 'valid' | 'invalid' | 'fallback';

export interface Assessment {
  id: string;
  code: AssessmentCode;
  name: string;
  version: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Dimension {
  id: string;
  assessment_id: string;
  name: string;
  code: string;
  display_order: number;
  low_max: number;
  med_max: number;
  created_at: string;
}

export interface Question {
  id: string;
  dimension_id: string;
  text: string;
  display_order: number;
  reverse_scored: boolean;
  is_anchor: boolean;
  created_at: string;
}

export interface Session {
  id: string;
  student_id: string;
  assessment_id: string;
  status: SessionStatus;
  track: Track;
  started_at: string;
  completed_at: string | null;
  created_at: string;
}

export interface Response {
  id: string;
  session_id: string;
  question_id: string;
  value: number;
  was_imputed: boolean;
  created_at: string;
}

export interface Score {
  id: string;
  session_id: string;
  dimension_id: string;
  raw_score: number;
  band: Band;
  confidence: number | null;
  questions_answered: number;
  created_at: string;
}

export interface Report {
  id: string;
  session_id: string;
  structured_json: ReportStructuredJSON;
  prompt_version: string | null;
  model: string | null;
  generated_at: string;
  validation_status: ValidationStatus;
  generation_attempts: number;
  latency_ms: number | null;
  created_at: string;
}

export interface CorrelationInsight {
  id: string;
  student_id: string;
  pattern_code: string;
  narrative_json: CorrelationNarrative;
  source_session_ids: string[];
  created_at: string;
}

export interface AssessmentSchema {
  id: string;
  code: AssessmentCode;
  name: string;
  version: string;
  dimensions: DimensionSchema[];
}

export interface DimensionSchema {
  id: string;
  code: string;
  name: string;
  display_order: number;
  low_max: number;
  med_max: number;
  questions: QuestionSchema[];
}

export interface QuestionSchema {
  id: string;
  text: string;
  display_order: number;
  reverse_scored: boolean;
  is_anchor: boolean;
}

export interface AnswerPayload {
  questionId: string;
  value: number;
}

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

export interface CorrelationNarrative {
  pattern_code: string;
  title: string;
  description: string;
  source_dimensions: string[];
}

export interface BandThresholds {
  low_max: number;
  med_max: number;
}

export interface StudentInfo {
  id: string;
  name: string;
  school_name: string | null;
}
