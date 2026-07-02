'use client';

import { useState, useEffect, use } from 'react';
import { ReportViewer } from '@/components/reports/report-viewer';
import type { ReportStructuredJSON } from '@/lib/reports/types';

interface ReportPageProps {
  params: Promise<{ sessionId: string }>;
}

export default function ReportPage({ params }: ReportPageProps) {
  const { sessionId } = use(params);
  const [report, setReport] = useState<ReportStructuredJSON | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(`report_${sessionId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setReport(parsed);
      } catch {
        setError('Failed to load report data.');
      }
    } else {
      setError('No report found. Please complete an assessment first.');
    }
    setIsLoading(false);
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mb-4">
            <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
          <p className="text-gray-600 font-medium text-sm sm:text-base">Loading your report...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Report Not Found</h2>
          <p className="text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">{error || 'Report not found.'}</p>
          <a
            href="/assessment"
            className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            Take an Assessment
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-4 sm:py-8 px-4">
      <ReportViewer report={report} />
    </div>
  );
}
