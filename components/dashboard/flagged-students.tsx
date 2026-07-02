'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface FlaggedStudent {
  studentId: string;
  studentName: string;
  reason: string;
  assessmentCode: string;
  flaggedDimensions: string[];
}

export function FlaggedStudents() {
  const [flagged, setFlagged] = useState<FlaggedStudent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFlaggedStudents();
  }, []);

  const fetchFlaggedStudents = async () => {
    try {
      const res = await fetch('/api/analytics/cohort?flagged=true');
      if (res.ok) {
        const result = await res.json();
        setFlagged(result.flagged || []);
      }
    } catch (error) {
      console.error('Failed to fetch flagged students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="text-gray-500">Loading flagged students...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        Flagged Students
        <span className="text-sm font-normal text-gray-500">(Informational only)</span>
      </h2>

      {flagged.length === 0 ? (
        <p className="text-gray-500">No students flagged at this time.</p>
      ) : (
        <div className="space-y-3">
          {flagged.map((student) => (
            <Link
              key={student.studentId}
              href={`/dashboard/student/${student.studentId}`}
              className="block p-4 rounded-lg border border-amber-200 bg-amber-50 hover:border-amber-300 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="font-medium text-gray-900">{student.studentName}</div>
                  <div className="text-sm text-gray-600">{student.reason}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {student.flaggedDimensions.map((dim) => (
                    <span
                      key={dim}
                      className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full"
                    >
                      {dim}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
