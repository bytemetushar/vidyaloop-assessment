import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { getDemoStudentData } from '@/lib/demo-data';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ studentId: string }> }
) {
  const { studentId } = await params;

  let supabase;
  try {
    supabase = await createServerClient();
  } catch {
    return NextResponse.json(getDemoStudentData(studentId));
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(getDemoStudentData(studentId));
  }

  const isOwnProfile = user.id === studentId;

  if (!isOwnProfile) {
    const { data: profile } = await supabase
      .from('students')
      .select('school_id')
      .eq('id', user.id)
      .single();

    const { data: targetStudent } = await supabase
      .from('students')
      .select('school_id')
      .eq('id', studentId)
      .single();

    if (!profile || !targetStudent || profile.school_id !== targetStudent.school_id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }
  }

  const { data: sessions } = await supabase
    .from('sessions')
    .select('id, assessment_id, completed_at, track')
    .eq('student_id', studentId)
    .eq('status', 'completed')
    .order('completed_at', { ascending: true });

  if (!sessions || sessions.length === 0) {
    return NextResponse.json({ sessions: [] });
  }

  const sessionIds = sessions.map((s) => s.id);

  const { data: scores } = await supabase
    .from('scores')
    .select('session_id, dimension_id, raw_score, band')
    .in('session_id', sessionIds);

  if (!scores) {
    return NextResponse.json({ sessions: [] });
  }

  const { data: dimensions } = await supabase
    .from('dimensions')
    .select('id, code, name, assessment_id');

  const { data: assessments } = await supabase
    .from('assessments')
    .select('id, code');

  if (!dimensions || !assessments) {
    return NextResponse.json({ sessions: [] });
  }

  const assessmentMap = new Map(assessments.map((a) => [a.id, a.code]));
  const dimensionMap = new Map(dimensions.map((d) => [d.id, d]));

  const sessionData = sessions.map((session) => {
    const sessionScores = scores.filter((s) => s.session_id === session.id);

    return {
      sessionId: session.id,
      assessmentCode: assessmentMap.get(session.assessment_id) || 'unknown',
      completedAt: session.completed_at,
      track: session.track,
      scores: sessionScores.map((s) => {
        const dim = dimensionMap.get(s.dimension_id);
        return {
          dimensionCode: dim?.code || 'unknown',
          dimensionName: dim?.name || 'Unknown',
          rawScore: s.raw_score,
          band: s.band,
        };
      }),
    };
  });

  return NextResponse.json({ sessions: sessionData });
}
