import type { CorrelationNarrative } from '@/lib/types';

interface CrossDimensionInsightProps {
  insights: CorrelationNarrative[];
}

export function CrossDimensionInsight({ insights }: CrossDimensionInsightProps) {
  if (!insights || insights.length === 0) return null;

  return (
    <div className="mt-8 space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Cross-Dimension Insights
      </h3>

      {insights.map((insight) => (
        <div
          key={insight.pattern_code}
          className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl border border-purple-100"
        >
          <h4 className="font-semibold text-purple-900 mb-2">
            {insight.title}
          </h4>
          <p className="text-purple-800 text-sm leading-relaxed">
            {insight.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {insight.source_dimensions.map((dim) => (
              <span
                key={dim}
                className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full"
              >
                {dim}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
