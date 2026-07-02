'use client';

import { useState, useEffect } from 'react';

interface CohortStudent {
  studentId: string;
  studentName: string;
  dimensions: {
    code: string;
    name: string;
    band: string;
    rawScore: number;
  }[];
}

interface FlaggedStudent {
  studentId: string;
  studentName: string;
  reason: string;
  assessmentCode: string;
  flaggedDimensions: string[];
}

function getBandStyle(band: string) {
  switch (band) {
    case 'high':
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200/80';
    case 'medium':
      return 'bg-amber-50 text-amber-700 border border-amber-200/80';
    case 'low':
      return 'bg-rose-50 text-rose-700 border border-rose-200/80';
    default:
      return 'bg-slate-50 text-slate-500 border border-slate-200';
  }
}

export default function SchoolDashboardPage() {
  const [cohortData, setCohortData] = useState<CohortStudent[]>([]);
  const [flaggedData, setFlaggedData] = useState<FlaggedStudent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/analytics/cohort');
        if (res.ok) {
          const data = await res.json();
          setCohortData(data.students || []);
          setFlaggedData(data.flagged || []);
        } else if (res.status === 401) {
          setError('auth');
        } else {
          setError('load');
        }
      } catch {
        setError('network');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const allDimensionCodes = Array.from(
    new Set(cohortData.flatMap((d) => d.dimensions.map((dim) => dim.code)))
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">School Cohort Dashboard</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Monitor student development patterns, cohort-wide trends, and support flags.</p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
          <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-500 font-medium">Loading cohort data...</p>
        </div>
      )}

      {/* Error / Not Configured State */}
      {!isLoading && error && (
        <div className="space-y-6">
          {/* Auth required */}
          {error === 'auth' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 flex gap-4 items-start">
              <div className="p-2 bg-white rounded-xl border border-amber-200 shadow-sm text-amber-600 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-amber-900">Authentication Required</h4>
                <p className="text-xs text-amber-700/80 mt-1 leading-relaxed">
                  Please sign in to access the cohort dashboard. Counselors and school admins need authenticated sessions to view student data.
                </p>
              </div>
            </div>
          )}

          {/* Network / load error */}
          {(error === 'load' || error === 'network') && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 sm:p-6 flex gap-4 items-start">
              <div className="p-2 bg-white rounded-xl border border-rose-200 shadow-sm text-rose-600 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-rose-900">Unable to Load Cohort Data</h4>
                <p className="text-xs text-rose-700/80 mt-1 leading-relaxed">
                  {error === 'network' 
                    ? 'Network error occurred. Please check your connection and try again.' 
                    : 'Could not load cohort data. Make sure Supabase is configured with the required tables (students, sessions, scores, dimensions).'}
                </p>
              </div>
            </div>
          )}

          {/* Demo preview of what the dashboard looks like */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-700">What You Will See Here</h3>
              <p className="text-xs text-slate-500 mt-0.5">Once configured, the dashboard provides these views:</p>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              {[
                { icon: '1', title: 'Cohort Heatmap', desc: 'A color-coded table showing each student\'s score band (High / Medium / Low) across all assessment dimensions.' },
                { icon: '2', title: 'Flagged Students', desc: 'Students with 2+ consecutive Low bands in any dimension are automatically flagged for counselor follow-up.' },
                { icon: '3', title: 'Longitudinal Trends', desc: 'Track individual student progress across multiple assessment cycles to measure growth over time.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-[10px] font-black flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Data Loaded Successfully */}
      {!isLoading && !error && (
        <>
          {/* Cohort Heatmap */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">Cohort Heatmap</h3>
                <p className="text-xs text-slate-500 mt-0.5">{cohortData.length} students evaluated</p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full uppercase tracking-wider">
                Latest Session
              </span>
            </div>

            {cohortData.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-sm text-slate-500 font-medium">No assessment data available yet.</p>
                <p className="text-xs text-slate-400 mt-1">Students will appear here once they complete an assessment.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="text-left py-3 px-4 sm:px-5 font-bold text-xs text-slate-500 uppercase tracking-wider">Student</th>
                      {allDimensionCodes.map((code) => (
                        <th key={code} className="text-center py-3 px-3 sm:px-4 font-bold text-xs text-slate-500 uppercase tracking-wider">
                          {code.replace(/_/g, ' ')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cohortData.map((student) => (
                      <tr key={student.studentId} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 px-4 sm:px-5 font-semibold text-slate-900">{student.studentName}</td>
                        {allDimensionCodes.map((code) => {
                          const dim = student.dimensions.find((d) => d.code === code);
                          return (
                            <td key={code} className="text-center py-3 px-3 sm:px-4">
                              {dim ? (
                                <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${getBandStyle(dim.band)}`}>
                                  {dim.rawScore}
                                </span>
                              ) : (
                                <span className="text-slate-300">--</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Flagged Students */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <h3 className="text-sm sm:text-base font-bold text-slate-900">Flagged Students</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full ml-1">
                Informational Only
              </span>
            </div>

            {flaggedData.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-slate-500 font-medium">No students flagged at this time.</p>
                <p className="text-xs text-slate-400 mt-1">Students with 2+ Low bands will appear here for follow-up.</p>
              </div>
            ) : (
              <div className="p-4 sm:p-5 space-y-3">
                {flaggedData.map((student) => (
                  <div
                    key={student.studentId}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl border border-amber-200 bg-amber-50/50 hover:border-amber-300 transition-colors"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900">{student.studentName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{student.reason}</div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {student.flaggedDimensions.map((dim) => (
                        <span key={dim} className="px-2 py-0.5 bg-rose-50 text-rose-700 text-[10px] font-bold border border-rose-200 rounded-full">
                          {dim}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
