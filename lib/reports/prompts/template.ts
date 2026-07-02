import type { Score, AssessmentSchema, StudentInfo, Track } from '@/lib/types';
import { PDA_SYSTEM_PROMPT, PDA_DIMENSION_NAMES, PDA_INPUT_TEMPLATE } from './pda-v4.2';
import { EBA_SYSTEM_PROMPT, EBA_DIMENSION_NAMES, EBA_INPUT_TEMPLATE } from './eba-v1';

interface DimensionInput {
  dimension_name: string;
  raw_score: number;
  band: string;
  questions_answered: number;
}

function getSystemPrompt(assessmentCode: string): string {
  return assessmentCode === 'eba' ? EBA_SYSTEM_PROMPT : PDA_SYSTEM_PROMPT;
}

function getDimensionNames(assessmentCode: string): Record<string, string> {
  return assessmentCode === 'eba' ? EBA_DIMENSION_NAMES : PDA_DIMENSION_NAMES;
}

function getTemplate(assessmentCode: string): string {
  return assessmentCode === 'eba' ? EBA_INPUT_TEMPLATE : PDA_INPUT_TEMPLATE;
}

function capitalizeBand(band: string): string {
  return band.charAt(0).toUpperCase() + band.slice(1);
}

function renderTemplate(
  template: string,
  studentInfo: StudentInfo,
  track: Track,
  dimensions: DimensionInput[]
): string {
  let result = template;

  result = result.replace('{{student_name}}', studentInfo.name);
  result = result.replace('{{school_name}}', studentInfo.school_name || 'Not specified');
  result = result.replace('{{track}}', track);

  const dimensionsBlock = dimensions
    .map(
      (d) =>
        `### ${d.dimension_name}\n- Raw Score: ${d.raw_score}/30\n- Band: ${capitalizeBand(d.band)}\n- Questions Answered: ${d.questions_answered}/6`
    )
    .join('\n\n');

  const eachRegex = /\{\{#each dimensions\}\}([\s\S]*?)\{\{\/each\}\}/;
  result = result.replace(eachRegex, dimensionsBlock);

  return result;
}

export interface AssembledPrompt {
  systemPrompt: string;
  userMessage: string;
}

export function assemblePrompt(
  assessmentCode: string,
  scores: Score[],
  assessment: AssessmentSchema,
  studentInfo: StudentInfo,
  track: Track
): AssembledPrompt {
  const systemPrompt = getSystemPrompt(assessmentCode);
  const dimensionNames = getDimensionNames(assessmentCode);
  const template = getTemplate(assessmentCode);

  const dimensions: DimensionInput[] = scores.map((score) => {
    const dimension = assessment.dimensions.find((d) => d.id === score.dimension_id);
    return {
      dimension_name: dimension ? dimensionNames[dimension.code] || dimension.name : 'Unknown',
      raw_score: score.raw_score,
      band: score.band,
      questions_answered: score.questions_answered,
    };
  });

  const userMessage = renderTemplate(template, studentInfo, track, dimensions);

  return { systemPrompt, userMessage };
}
