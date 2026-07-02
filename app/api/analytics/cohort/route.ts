import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { getFlaggedStudents } from '@/lib/analytics/flagging';
import { getDemoCohortData } from '@/lib/demo-data';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const flaggedOnly = url.searchParams.get('flagged') === 'true';

  let supabase;
  try {
    supabase = await createServerClient();
  } catch {
    const demo = getDemoCohortData();
    if (flaggedOnly) return NextResponse.json({ students: demo.students, flagged: demo.flagged });
    return NextResponse.json({ students: demo.students, flagged: [] });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    const demo = getDemoCohortData();
    if (flaggedOnly) return NextResponse.json({ students: demo.students, flagged: demo.flagged });
    return NextResponse.json({ students: demo.students, flagged: [] });
  }

  const { data: student } = await supabase
    .from('students')
    .select('school_id')
    .eq('id', user.id)
    .single();

  if (!student) {
    const demo = getDemoCohortData();
    if (flaggedOnly) return NextResponse.json({ students: demo.students, flagged: demo.flagged });
    return NextResponse.json({ students: demo.students, flagged: [] });
  }

  const { data: schoolStudents } = await supabase
    .from('students')
    .select('id, full_name')
    .eq('school_id', student.school_id);

  if (!schoolStudents || schoolStudents.length === 0) {
    return NextResponse.json({ students: [], flagged: [] });
  }

  const studentIds = schoolStudents.map((s) => s.id);
  const studentNameMap = new Map(schoolStudents.map((s) => [s.id, s.full_name]));

  const { data: sessions } = await supabase
    .from('sessions')
    .select('id, student_id, assessment_id, completed_at')
    .in('student_id', studentIds)
    .eq('status', 'completed')
    .order('completed_at', { ascending: false });

  if (!sessions || sessions.length === 0) {
    return NextResponse.json({ students: [], flagged: [] });
  }

  const sessionIds = sessions.map((s) => s.id);
  const sessionMap = new Map(sessions.map((s) => [s.id, s]));

  const { data: scores } = await supabase
    .from('scores')
    .select('session_id, dimension_id, raw_score, band')
    .in('session_id', sessionIds);

  if (!scores) {
    return NextResponse.json({ students: [], flagged: [] });
  }

  const { data: dimensions } = await supabase
    .from('dimensions')
    .select('id, code, assessment_id');

  const { data: assessments } = await supabase
    .from('assessments')
    .select('id, code');

  if (!dimensions || !assessments) {
    return NextResponse.json({ students: [], flagged: [] });
  }

  const assessmentMap = new Map(assessments.map((a) => [a.id, a.code]));
  const dimensionMap = new Map(dimensions.map((d) => [d.id, d]));

  const cohortData = studentIds.map((sid) => {
    const studentSessions = sessions.filter((s) => s.student_id === sid);
    const latestSession = studentSessions[0];

    if (!latestSession) {
      return {
        studentId: sid,
        studentName: studentNameMap.get(sid) || 'Unknown',
        dimensions: [],
      };
    }

    const sessionScores = scores.filter((s) => s.session_id === latestSession.id);

    return {
      studentId: sid,
      studentName: studentNameMap.get(sid) || 'Unknown',
      dimensions: sessionScores.map((s) => {
        const dim = dimensionMap.get(s.dimension_id);
        return {
          code: dim?.code || 'unknown',
          name: dim?.code?.replace(/_/g, ' ') || 'Unknown',
          band: s.band,
          rawScore: s.raw_score,
        };
      }),
    };
  });

  if (flaggedOnly) {
    const allScoreEntries = scores.map((s) => {
      const session = sessionMap.get(s.session_id);
      const dim = dimensionMap.get(s.dimension_id);
      const assessment = dim ? assessmentMap.get(dim.assessment_id) : null;

      return {
        studentId: session?.student_id || '',
        studentName: studentNameMap.get(session?.student_id || '') || 'Unknown',
        assessmentCode: assessment || '',
        dimensionCode: dim?.code || '',
        band: s.band as 'low' | 'medium' | 'high',
        consecutiveLow: 0,
      };
    });

    const flagged = getFlaggedStudents(allScoreEntries);

    return NextResponse.json({ students: cohortData, flagged });
  }

  return NextResponse.json({ students: cohortData, flagged: [] });
}
