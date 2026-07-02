import type { OverallSnapshot } from '@/lib/reports/types';

interface OverallSnapshotProps {
  overall: OverallSnapshot;
}

export function OverallSnapshotPage({ overall }: OverallSnapshotProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border border-blue-100 p-5 sm:p-8">
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Overall Snapshot</h2>
        </div>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{overall.summary}</p>
      </div>

      {/* Two Column Layout - stacks on mobile */}
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Strongest Areas */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 sm:p-4">
            <div className="flex items-center gap-2 text-white">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <h3 className="font-semibold text-sm sm:text-base">Strongest Areas</h3>
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <ul className="space-y-2.5 sm:space-y-3">
              {overall.strongest_areas.map((area, i) => (
                <li key={i} className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-xs sm:text-sm leading-relaxed">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Growth Areas */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-3 sm:p-4">
            <div className="flex items-center gap-2 text-white">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <h3 className="font-semibold text-sm sm:text-base">Growth Areas</h3>
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <ul className="space-y-2.5 sm:space-y-3">
              {overall.growth_areas.map((area, i) => (
                <li key={i} className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-amber-100 rounded-full flex items-center justify-center">
                    <span className="text-amber-600 text-[10px] sm:text-xs font-bold">{i + 1}</span>
                  </span>
                  <span className="text-gray-600 text-xs sm:text-sm leading-relaxed">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Recommended Focus */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-white">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <h3 className="font-semibold text-sm sm:text-base">Recommended Focus</h3>
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <ul className="space-y-2.5 sm:space-y-3">
            {overall.recommended_focus.map((focus, i) => (
              <li key={i} className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 bg-blue-50 rounded-xl">
                <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold">
                  {i + 1}
                </span>
                <span className="text-gray-700 text-xs sm:text-sm leading-relaxed font-medium">{focus}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Encouragement */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 p-5 sm:p-8 text-center">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <p className="text-purple-800 italic leading-relaxed text-sm sm:text-lg">"{overall.encouragement}"</p>
      </div>
    </div>
  );
}
