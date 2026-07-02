import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { detectPatterns, detectLongitudinalChanges } from '@/lib/correlation/engine';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ studentId: string }> }
) {
  const { studentId } = await params;

  const supabase = await createServerClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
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

  const patterns = await detectPatterns(studentId);
  const longitudinalChanges = await detectLongitudinalChanges(studentId);

  return NextResponse.json({
    studentId,
    patterns,
    longitudinalChanges,
  });
}
