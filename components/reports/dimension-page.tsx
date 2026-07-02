import type { DimensionReport } from '@/lib/reports/types';

interface DimensionPageProps {
  dimension: DimensionReport;
  index: number;
}

function getBandColor(band: string): { bg: string; text: string; border: string; gradient: string } {
  switch (band) {
    case 'high':
      return { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', gradient: 'from-green-500 to-emerald-600' };
    case 'medium':
      return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', gradient: 'from-amber-400 to-orange-500' };
    case 'low':
      return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', gradient: 'from-red-400 to-rose-500' };
    default:
      return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', gradient: 'from-gray-400 to-gray-500' };
  }
}

function getBandLabel(band: string): string {
  switch (band) {
    case 'high': return 'Strong';
    case 'medium': return 'Developing';
    case 'low': return 'Needs Attention';
    default: return band;
  }
}

function ScoreGauge({ score, max = 30, band }: { score: number; max?: number; band: string }) {
  const percent = Math.round((score / max) * 100);
  const colors = getBandColor(band);

  return (
    <div className="relative">
      <svg className="w-20 h-20 sm:w-32 sm:h-32" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="50" cy="50" r="42"
          fill="none"
          stroke="url(#gauge-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${percent * 2.64} 264`}
          transform="rotate(-90 50 50)"
          className="transition-all duration-1000"
        />
        <defs>
          <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className={`stop-color-${band === 'high' ? 'green' : band === 'medium' ? 'amber' : 'red'}-400`} />
            <stop offset="100%" className={`stop-color-${band === 'high' ? 'green' : band === 'medium' ? 'amber' : 'red'}-600`} />
          </linearGradient>
        </defs>
        <text x="50" y="45" textAnchor="middle" className="text-2xl font-bold fill-gray-900">{score}</text>
        <text x="50" y="60" textAnchor="middle" className="text-xs fill-gray-400">of {max}</text>
      </svg>
      <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border}`}>
        {getBandLabel(band)}
      </div>
    </div>
  );
}

export function DimensionPage({ dimension, index }: DimensionPageProps) {
  const colors = getBandColor(dimension.band);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className={`bg-gradient-to-r ${colors.gradient} p-4 sm:p-6 text-white`}>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-white/70 text-xs sm:text-sm font-medium mb-0.5 sm:mb-1">Dimension {index + 1} of 5</p>
            <h2 className="text-lg sm:text-2xl font-bold truncate">{dimension.name}</h2>
          </div>
          <div className="flex-shrink-0">
            <ScoreGauge score={dimension.raw_score} band={dimension.band} />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="p-4 sm:p-6 border-b border-gray-100">
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{dimension.summary}</p>
      </div>

      {/* Strengths & Challenges - stack on mobile */}
      <div className="grid sm:grid-cols-2 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Strengths</h3>
          </div>
          <ul className="space-y-2 sm:space-y-3">
            {dimension.strengths.map((strength, i) => (
              <li key={i} className="flex items-start gap-2 sm:gap-3">
                <span className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-green-600 text-[10px] sm:text-xs font-bold">{i + 1}</span>
                </span>
                <span className="text-gray-600 text-xs sm:text-sm leading-relaxed">{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-amber-100 rounded-lg flex items-center justify-center">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Growth Areas</h3>
          </div>
          <ul className="space-y-2 sm:space-y-3">
            {dimension.challenges.map((challenge, i) => (
              <li key={i} className="flex items-start gap-2 sm:gap-3">
                <span className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-amber-100 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-amber-600 text-[10px] sm:text-xs font-bold">{i + 1}</span>
                </span>
                <span className="text-gray-600 text-xs sm:text-sm leading-relaxed">{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Advice */}
      <div className="p-4 sm:p-6 bg-blue-50 border-t border-blue-100">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-blue-900 mb-1 sm:mb-2 text-sm sm:text-base">Improvement Advice</h3>
            <p className="text-blue-800 text-xs sm:text-sm leading-relaxed">{dimension.advice}</p>
          </div>
        </div>
      </div>

      {/* Action Steps */}
      <div className="p-4 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          Action Steps
        </h3>
        <div className="space-y-2 sm:space-y-3">
          {dimension.action_steps.map((step, i) => (
            <div key={i} className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 bg-gray-50 rounded-xl">
              <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold">
                {i + 1}
              </span>
              <span className="text-gray-600 text-xs sm:text-sm leading-relaxed">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
