'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface DashboardStats {
  totalAssessments: number;
  studentsAssessed: number;
  completionRate: number;
  recentActivity: { name: string; assessment: string; date: string; status: string }[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/analytics/cohort');
        if (res.ok) {
          const data = await res.json();
          const students = data.students || [];
          const flagged = data.flagged || [];
          setStats({
            totalAssessments: students.reduce((acc: number, s: { dimensions: unknown[] }) => acc + (s.dimensions.length > 0 ? 1 : 0), 0),
            studentsAssessed: students.length,
            completionRate: students.length > 0 ? Math.round((students.filter((s: { dimensions: unknown[] }) => s.dimensions.length > 0).length / students.length) * 100) : 0,
            recentActivity: [],
          });
        } else {
          setStats(null);
        }
      } catch {
        setStats(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      label: 'Total Assessments',
      value: stats ? String(stats.totalAssessments) : '--',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: 'bg-blue-50 text-blue-600 border-blue-100',
      ringColor: 'ring-blue-500/10',
    },
    {
      label: 'Students Assessed',
      value: stats ? String(stats.studentsAssessed) : '--',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      ringColor: 'ring-emerald-500/10',
    },
    {
      label: 'Completion Rate',
      value: stats ? `${stats.completionRate}%` : '--%',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      ringColor: 'ring-indigo-500/10',
    },
  ];

  const quickActions = [
    {
      title: 'Start PDA Assessment',
      desc: 'Take the Personality Development Assessment',
      href: '/assessment/pda',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: 'bg-blue-50 text-blue-600 border-blue-100',
      hoverBorder: 'hover:border-blue-300 hover:bg-blue-50',
    },
    {
      title: 'Start EBA Assessment',
      desc: 'Take the Emotional Balance Assessment',
      href: '/assessment/eba',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      hoverBorder: 'hover:border-indigo-300 hover:bg-indigo-50',
    },
    {
      title: 'View School Cohort',
      desc: 'See heatmap, trends, and flagged students',
      href: '/dashboard/school',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      hoverBorder: 'hover:border-emerald-300 hover:bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">Monitor assessments, student progress, and cohort analytics.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {statCards.map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200/80 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-1">{card.label}</p>
                {isLoading ? (
                  <div className="h-8 w-16 bg-slate-100 rounded-lg animate-pulse" />
                ) : (
                  <p className="text-2xl sm:text-3xl font-black text-slate-900">{card.value}</p>
                )}
              </div>
              <div className={`p-2.5 rounded-xl border ${card.color} ring-4 ${card.ringColor}`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {quickActions.map((action, i) => (
            <Link
              key={i}
              href={action.href}
              className={`group flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all ${action.hoverBorder} hover:shadow-md`}
            >
              <div className={`p-2.5 rounded-xl border ${action.color} flex-shrink-0 group-hover:scale-105 transition-transform`}>
                {action.icon}
              </div>
              <div>
                <div className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 transition-colors">{action.title}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-0.5">{action.desc}</div>
              </div>
              <svg className="w-4 h-4 text-slate-300 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* How It Works / Getting Started */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-8">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mb-6">How Vidyaloop Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              step: '01',
              title: 'Student Takes Assessment',
              desc: 'A student picks PDA or EBA and answers ~30 adaptive Likert questions in about 12 minutes.',
              color: 'from-blue-600 to-indigo-600',
            },
            {
              step: '02',
              title: 'AI Generates Report',
              desc: 'Our scoring engine computes dimension bands, and the AI (v4.2) writes a personalized, encouraging report.',
              color: 'from-indigo-600 to-purple-600',
            },
            {
              step: '03',
              title: 'Insights & Tracking',
              desc: 'Counselors view cohort heatmaps, track longitudinal trends, and get auto-flagged alerts for at-risk students.',
              color: 'from-emerald-500 to-teal-500',
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-black text-xs flex-shrink-0 shadow-md`}>
                {item.step}
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State / No Data Info */}
      {stats === null && !isLoading && (
        <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-5 sm:p-6 flex gap-4 items-start">
          <div className="p-2 bg-white rounded-xl border border-blue-100 shadow-sm text-blue-600 flex-shrink-0">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-bold text-blue-900">No Cohort Data Available Yet</h4>
            <p className="text-xs text-blue-700/80 mt-1 leading-relaxed">
              Connect your Supabase database and configure environment variables to start seeing real cohort analytics here. In the meantime, you can explore the assessment flow by taking a test yourself.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
