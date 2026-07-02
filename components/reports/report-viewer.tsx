'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { ReportStructuredJSON } from '@/lib/reports/types';
import { DimensionPage } from './dimension-page';
import { OverallSnapshotPage } from './overall-snapshot';

const PdfDownloadButton = dynamic(
  () => import('./pdf-report').then((mod) => mod.PdfDownloadButton),
  { ssr: false, loading: () => <button disabled className="px-4 py-2 bg-gray-300 text-white font-semibold rounded-lg text-sm">Loading...</button> }
);

interface ReportViewerProps {
  report: ReportStructuredJSON;
}

function ScoreBar({ score, max = 30 }: { score: number; max?: number }) {
  const percent = Math.round((score / max) * 100);
  let color = 'bg-red-400';
  if (percent > 73) color = 'bg-green-500';
  else if (percent > 43) color = 'bg-amber-400';

  return (
    <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${percent}%` }} />
    </div>
  );
}

function getBandGradient(band: string): string {
  switch (band) {
    case 'high': return 'from-green-500 to-emerald-600';
    case 'medium': return 'from-amber-400 to-orange-500';
    case 'low': return 'from-red-400 to-rose-500';
    default: return 'from-gray-400 to-gray-500';
  }
}

function getBandText(band: string): string {
  switch (band) {
    case 'high': return 'Strong';
    case 'medium': return 'Developing';
    case 'low': return 'Needs Attention';
    default: return band;
  }
}

export function ReportViewer({ report }: ReportViewerProps) {
  const [activeTab, setActiveTab] = useState<'dimensions' | 'overall'>('dimensions');
  const [activeDimension, setActiveDimension] = useState(0);

  const avgScore = report.dimensions.length > 0
    ? Math.round(report.dimensions.reduce((sum, d) => sum + d.raw_score, 0) / report.dimensions.length)
    : 0;

  const highCount = report.dimensions.filter((d) => d.band === 'high').length;
  const medCount = report.dimensions.filter((d) => d.band === 'medium').length;
  const lowCount = report.dimensions.filter((d) => d.band === 'low').length;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-36 sm:w-48 h-36 sm:h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div className="min-w-0">
              <p className="text-blue-200 text-xs sm:text-sm font-medium mb-1">
                {report.assessment_code === 'pda' ? 'Personality Development Assessment' : 'Emotional Balance Assessment'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Your Report</h1>
              <p className="text-blue-100 text-sm sm:text-base">
                {report.student_name}
                {report.age && ` · Age ${report.age}`}
                {report.school_name && ` · ${report.school_name}`}
              </p>
            </div>
            <div className="flex-shrink-0">
              <PdfDownloadButton report={report} />
            </div>
          </div>

          {/* Score Summary Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
              <p className="text-xl sm:text-3xl font-bold">{avgScore}<span className="text-sm sm:text-lg text-blue-200">/30</span></p>
              <p className="text-blue-200 text-[10px] sm:text-sm mt-0.5 sm:mt-1">Avg Score</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
              <p className="text-xl sm:text-3xl font-bold">{report.dimensions.length}</p>
              <p className="text-blue-200 text-[10px] sm:text-sm mt-0.5 sm:mt-1">Dimensions</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
              <div className="flex justify-center gap-1 sm:gap-2 text-[10px] sm:text-sm flex-wrap">
                {highCount > 0 && <span className="px-1.5 sm:px-2 py-0.5 bg-green-400/30 rounded-full">{highCount} Strong</span>}
                {medCount > 0 && <span className="px-1.5 sm:px-2 py-0.5 bg-amber-400/30 rounded-full">{medCount} Mid</span>}
                {lowCount > 0 && <span className="px-1.5 sm:px-2 py-0.5 bg-red-400/30 rounded-full">{lowCount} Low</span>}
              </div>
              <p className="text-blue-200 text-[10px] sm:text-sm mt-1 sm:mt-2">Bands</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dimension Score Cards - scrollable on mobile, grid on desktop */}
      <div className="flex sm:grid sm:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        {report.dimensions.map((dim, i) => (
          <button
            key={dim.code}
            onClick={() => { setActiveTab('dimensions'); setActiveDimension(i); }}
            className={`relative overflow-hidden rounded-lg sm:rounded-xl p-3 sm:p-4 text-left transition-all duration-200 border-2 flex-shrink-0 w-[140px] sm:w-auto ${
              activeTab === 'dimensions' && activeDimension === i
                ? 'border-blue-500 shadow-lg scale-[1.02]'
                : 'border-transparent hover:border-gray-200 bg-white'
            }`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${getBandGradient(dim.band)}`} />
            <p className="text-[10px] sm:text-xs text-gray-500 mb-0.5 sm:mb-1 truncate">{dim.name}</p>
            <p className="text-lg sm:text-xl font-bold text-gray-900">{dim.raw_score}<span className="text-xs sm:text-sm text-gray-400">/30</span></p>
            <ScoreBar score={dim.raw_score} />
            <span className={`inline-block mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 rounded-full ${
              dim.band === 'high' ? 'bg-green-100 text-green-700' :
              dim.band === 'medium' ? 'bg-amber-100 text-amber-700' :
              'bg-red-100 text-red-700'
            }`}>
              {getBandText(dim.band)}
            </span>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 sm:mb-8 bg-gray-100 p-1 rounded-xl w-full sm:w-fit">
        <button
          onClick={() => setActiveTab('dimensions')}
          className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'dimensions'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Dimensions
        </button>
        <button
          onClick={() => setActiveTab('overall')}
          className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'overall'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Overall
        </button>
      </div>

      {/* Content */}
      {activeTab === 'dimensions' && (
        <DimensionPage
          dimension={report.dimensions[activeDimension]}
          index={activeDimension}
        />
      )}

      {activeTab === 'overall' && (
        <OverallSnapshotPage overall={report.overall} />
      )}

      {/* Cross Dimension Insight */}
      {report.cross_dimension_insight && (
        <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl border border-purple-100">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-purple-900">
              {report.cross_dimension_insight.title}
            </h3>
          </div>
          <p className="text-purple-800 leading-relaxed text-sm sm:text-base">{report.cross_dimension_insight.description}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-400">
        Generated on {new Date(report.generated_at).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        })}
      </div>
    </div>
  );
}
