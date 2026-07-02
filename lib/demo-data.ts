const DEMO_STUDENTS = [
  { id: 'demo-stu-1', full_name: 'Aarav Sharma' },
  { id: 'demo-stu-2', full_name: 'Rohit Sen' },
  { id: 'demo-stu-3', full_name: 'Sneha Roy' },
  { id: 'demo-stu-4', full_name: 'Vikram Rao' },
  { id: 'demo-stu-5', full_name: 'Anaya Gupta' },
  { id: 'demo-stu-6', full_name: 'Priya Mehta' },
  { id: 'demo-stu-7', full_name: 'Arjun Nair' },
  { id: 'demo-stu-8', full_name: 'Divya Patel' },
];

const PDA_DIMENSIONS = [
  { id: 'dim-pda-1', code: 'confidence', name: 'Confidence & Expression', assessment_id: 'asmt-pda' },
  { id: 'dim-pda-2', code: 'self_awareness', name: 'Self-Awareness', assessment_id: 'asmt-pda' },
  { id: 'dim-pda-3', code: 'decision_making', name: 'Decision-Making Style', assessment_id: 'asmt-pda' },
  { id: 'dim-pda-4', code: 'emotional_balance', name: 'Emotional Balance', assessment_id: 'asmt-pda' },
  { id: 'dim-pda-5', code: 'drive', name: 'Drive & Future Orientation', assessment_id: 'asmt-pda' },
];

const EBA_DIMENSIONS = [
  { id: 'dim-eba-1', code: 'stress_handling', name: 'Stress Handling', assessment_id: 'asmt-eba' },
  { id: 'dim-eba-2', code: 'emotional_regulation', name: 'Emotional Regulation', assessment_id: 'asmt-eba' },
  { id: 'dim-eba-3', code: 'resilience', name: 'Resilience & Recovery', assessment_id: 'asmt-eba' },
  { id: 'dim-eba-4', code: 'emotional_awareness', name: 'Emotional Awareness', assessment_id: 'asmt-eba' },
  { id: 'dim-eba-5', code: 'social_comfort', name: 'Social & Emotional Comfort', assessment_id: 'asmt-eba' },
];

function bandForScore(score: number): 'low' | 'medium' | 'high' {
  if (score <= 13) return 'low';
  if (score <= 22) return 'medium';
  return 'high';
}

function randomScore(min = 8, max = 28): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateSessionScores(dimensions: typeof PDA_DIMENSIONS, seed: number) {
  const rng = mulberry32(seed);
  return dimensions.map((dim) => {
    const rawScore = Math.floor(rng() * 21) + 8;
    return {
      dimension_id: dim.id,
      dimensionCode: dim.code,
      dimensionName: dim.name,
      raw_score: rawScore,
      band: bandForScore(rawScore),
      rawScore,
    };
  });
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDemoCohortData() {
  const sessions = DEMO_STUDENTS.map((student, idx) => {
    const assessmentCode = idx % 2 === 0 ? 'pda' : 'eba';
    const dims = assessmentCode === 'pda' ? PDA_DIMENSIONS : EBA_DIMENSIONS;
    const scores = generateSessionScores(dims, idx + 1);
    return {
      id: `demo-session-${idx + 1}`,
      student_id: student.id,
      assessment_id: assessmentCode === 'pda' ? 'asmt-pda' : 'asmt-eba',
      completed_at: new Date(Date.now() - idx * 7 * 86400000).toISOString(),
    };
  });

  const allScores = sessions.flatMap((session, sIdx) => {
    const student = DEMO_STUDENTS[sIdx];
    const assessmentCode = sIdx % 2 === 0 ? 'pda' : 'eba';
    const dims = assessmentCode === 'pda' ? PDA_DIMENSIONS : EBA_DIMENSIONS;
    return generateSessionScores(dims, sIdx + 1).map((s) => ({
      session_id: session.id,
      dimension_id: s.dimension_id,
      raw_score: s.raw_score,
      band: s.band,
      student_id: student.id,
    }));
  });

  const cohortData = DEMO_STUDENTS.map((student, idx) => ({
    studentId: student.id,
    studentName: student.full_name,
    dimensions: (idx % 2 === 0 ? PDA_DIMENSIONS : EBA_DIMENSIONS).map((dim) => {
      const score = allScores.find(
        (s) => s.student_id === student.id && s.dimension_id === dim.id
      );
      return {
        code: dim.code,
        name: dim.name,
        band: score?.band || 'medium',
        rawScore: score?.raw_score || 15,
      };
    }),
  }));

  const flagged = [
    {
      studentId: 'demo-stu-5',
      studentName: 'Anaya Gupta',
      reason: 'Multiple Low bands detected in: emotional regulation, social comfort',
      assessmentCode: 'eba',
      flaggedDimensions: ['emotional regulation', 'social comfort'],
    },
    {
      studentId: 'demo-stu-6',
      studentName: 'Priya Mehta',
      reason: 'Low band detected in: emotional balance',
      assessmentCode: 'pda',
      flaggedDimensions: ['emotional balance'],
    },
  ];

  return { students: cohortData, flagged };
}

export function getDemoStudentData(studentId: string) {
  const student = DEMO_STUDENTS.find((s) => s.id === studentId);
  if (!student) return { sessions: [] };

  const sessionCount = 3;
  const sessions = Array.from({ length: sessionCount }, (_, i) => {
    const assessmentCode = i % 2 === 0 ? 'pda' : 'eba';
    const dims = assessmentCode === 'pda' ? PDA_DIMENSIONS : EBA_DIMENSIONS;
    const scores = generateSessionScores(dims, parseInt(studentId.slice(-1)) + i * 10);

    return {
      sessionId: `demo-ses-${studentId}-${i + 1}`,
      assessmentCode,
      completedAt: new Date(Date.now() - (sessionCount - 1 - i) * 30 * 86400000).toISOString(),
      track: i === 0 ? 'senior' : 'junior',
      scores: scores.map((s) => ({
        dimensionCode: s.dimensionCode,
        dimensionName: s.dimensionName,
        rawScore: s.rawScore,
        band: s.band,
      })),
    };
  });

  return { sessions };
}

export function getDemoStudentById(studentId: string) {
  return DEMO_STUDENTS.find((s) => s.id === studentId) || null;
}
