export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const BANNED_OPENERS = [
  /^You are a/gi,
  /^You are the/gi,
];

const REQUIRED_DIMENSION_SECTIONS = [
  'Summary',
  'Strengths',
  'Challenges',
  'Improvement Advice',
  'Action Steps',
];

const REQUIRED_OVERALL_SECTIONS = [
  'Overall',
  'Strongest Areas',
  'Growth Areas',
  'Recommended Focus',
  'Encouragement',
];

const BANNED_PATTERNS = [
  /[\u{1F600}-\u{1F64F}]/gu,
  /[\u{1F300}-\u{1F5FF}]/gu,
  /[\u{1F680}-\u{1F6FF}]/gu,
  /[\u{1F1E0}-\u{1F1FF}]/gu,
  /[\u{2600}-\u{26FF}]/gu,
  /[\u{2700}-\u{27BF}]/gu,
];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateSectionStructure(text: string): string[] {
  const errors: string[] = [];

  for (const section of REQUIRED_DIMENSION_SECTIONS) {
    const regex = new RegExp(`\\*\\*${section}\\*\\*`, 'i');
    if (!regex.test(text)) {
      errors.push(`Missing required section: "${section}"`);
    }
  }

  let overallFound = false;
  for (const section of REQUIRED_OVERALL_SECTIONS) {
    const regex = new RegExp(`\\*\\*${section}\\*\\*`, 'i');
    if (regex.test(text)) {
      overallFound = true;
    }
  }

  if (!overallFound) {
    errors.push('Missing overall summary section');
  }

  return errors;
}

function validateBullets(text: string): string[] {
  const errors: string[] = [];

  const bulletSections = ['Strengths', 'Challenges', 'Action Steps'];

  for (const section of bulletSections) {
    const regex = new RegExp(`\\*\\*${section}\\*\\*([\\s\\S]*?)(?=\\*\\*|---|$)`, 'i');
    const match = text.match(regex);

    if (match) {
      const sectionText = match[1];
      const bullets = sectionText.match(/^- /gm);

      if (!bullets || bullets.length < 3) {
        errors.push(`Section "${section}" needs at least 3 bullet points (found ${bullets?.length || 0})`);
      }
    }
  }

  return errors;
}

function validateWordCounts(text: string): string[] {
  const errors: string[] = [];

  const summaryRegex = /\*\*Summary\*\*\s*\n([\s\S]*?)(?=\*\*Strengths\*\*|$)/gi;
  let summaryMatch;

  while ((summaryMatch = summaryRegex.exec(text)) !== null) {
    const wordCount = countWords(summaryMatch[1]);
    if (wordCount < 80 || wordCount > 170) {
      errors.push(`Summary word count ${wordCount} is outside acceptable range (80-170)`);
    }
  }

  return errors;
}

function validateNoBannedPatterns(text: string): string[] {
  const errors: string[] = [];

  for (const pattern of BANNED_PATTERNS) {
    if (pattern.test(text)) {
      errors.push('Report contains banned emoji or special characters');
      break;
    }
  }

  for (const opener of BANNED_OPENERS) {
    const matches = text.match(opener);
    if (matches && matches.length > 1) {
      errors.push('Report has repetitive opening patterns');
      break;
    }
  }

  return errors;
}

function validateSectionOrder(text: string): string[] {
  const errors: string[] = [];

  const summaryIndex = text.indexOf('**Summary**');
  const strengthsIndex = text.indexOf('**Strengths**');
  const challengesIndex = text.indexOf('**Challenges**');
  const adviceIndex = text.indexOf('**Improvement Advice**');
  const actionIndex = text.indexOf('**Action Steps**');

  if (summaryIndex !== -1 && strengthsIndex !== -1 && summaryIndex > strengthsIndex) {
    errors.push('Section order violation: Summary must come before Strengths');
  }
  if (strengthsIndex !== -1 && challengesIndex !== -1 && strengthsIndex > challengesIndex) {
    errors.push('Section order violation: Strengths must come before Challenges');
  }
  if (challengesIndex !== -1 && adviceIndex !== -1 && challengesIndex > adviceIndex) {
    errors.push('Section order violation: Challenges must come before Improvement Advice');
  }
  if (adviceIndex !== -1 && actionIndex !== -1 && adviceIndex > actionIndex) {
    errors.push('Section order violation: Improvement Advice must come before Action Steps');
  }

  return errors;
}

export function validateReport(text: string): ValidationResult {
  const errors: string[] = [
    ...validateSectionStructure(text),
    ...validateBullets(text),
    ...validateWordCounts(text),
    ...validateNoBannedPatterns(text),
    ...validateSectionOrder(text),
  ];

  return {
    valid: errors.length === 0,
    errors,
  };
}
