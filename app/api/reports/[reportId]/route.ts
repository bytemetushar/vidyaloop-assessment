import { NextResponse } from 'next/server';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ reportId: string }> }
) {
  const { reportId } = await params;

  return NextResponse.json({
    reportId,
    note: 'Reports are stored in localStorage in demo mode. Access via client-side.',
  });
}
