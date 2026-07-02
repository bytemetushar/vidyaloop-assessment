import type { Score, StudentInfo, Track, AssessmentSchema, ReportStructuredJSON } from '@/lib/types';
import { generateFallbackReport } from './fallback';

interface GenerateReportResult {
  report: ReportStructuredJSON;
  promptVersion: string;
  model: string;
  validationStatus: 'valid' | 'fallback';
  generationAttempts: number;
  latencyMs: number;
}

export async function generateReport(
  scores: Score[],
  assessment: AssessmentSchema,
  studentInfo: StudentInfo,
  track: Track,
  _sessionId: string
): Promise<GenerateReportResult> {
  const startTime = Date.now();
  const promptVersion = assessment.code === 'eba' ? 'eba-v1' : 'pda-v4.2';

  const report = generateFallbackReport(scores, assessment, studentInfo, track);

  return {
    report,
    promptVersion,
    model: 'fallback-template',
    validationStatus: 'fallback',
    generationAttempts: 1,
    latencyMs: Date.now() - startTime,
  };
}
