import type { Band } from '@/lib/types';

interface FlaggedStudent {
  studentId: string;
  studentName: string;
  reason: string;
  assessmentCode: string;
  flaggedDimensions: string[];
}

interface ScoreEntry {
  studentId: string;
  studentName: string;
  assessmentCode: string;
  dimensionCode: string;
  band: Band;
  consecutiveLow: number;
}

export function getFlaggedStudents(scores: ScoreEntry[]): FlaggedStudent[] {
  const studentFlags = new Map<string, FlaggedStudent>();

  const byStudent = new Map<string, ScoreEntry[]>();
  for (const score of scores) {
    const list = byStudent.get(score.studentId) || [];
    list.push(score);
    byStudent.set(score.studentId, list);
  }

  for (const [studentId, studentScores] of byStudent) {
    const flaggedDimensions: string[] = [];

    const byDimension = new Map<string, ScoreEntry[]>();
    for (const score of studentScores) {
      const list = byDimension.get(score.dimensionCode) || [];
      list.push(score);
      byDimension.set(score.dimensionCode, list);
    }

    for (const [dimensionCode, dimScores] of byDimension) {
      const sortedScores = dimScores.sort((a, b) =>
        a.consecutiveLow - b.consecutiveLow
      );

      let consecutiveLow = 0;
      for (const score of sortedScores) {
        if (score.band === 'low') {
          consecutiveLow++;
        } else {
          consecutiveLow = 0;
        }
      }

      if (consecutiveLow >= 2) {
        flaggedDimensions.push(dimensionCode.replace(/_/g, ' '));
      }
    }

    if (flaggedDimensions.length > 0) {
      const existing = studentFlags.get(studentId);
      if (existing) {
        existing.flaggedDimensions.push(...flaggedDimensions);
      } else {
        studentFlags.set(studentId, {
          studentId,
          studentName: studentScores[0]?.studentName || 'Unknown',
          reason: `Multiple Low bands detected in: ${flaggedDimensions.join(', ')}`,
          assessmentCode: studentScores[0]?.assessmentCode || '',
          flaggedDimensions,
        });
      }
    }
  }

  return Array.from(studentFlags.values());
}
