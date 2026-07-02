'use client';

import { useState, useEffect } from 'react';

interface TrendData {
  sessionId: string;
  assessmentCode: string;
  completedAt: string;
  scores: {
    dimensionCode: string;
    dimensionName: string;
    rawScore: number;
    band: string;
  }[];
}

interface TrendChartProps {
  studentId: string;
}

function getBandColor(band: string): string {
  switch (band) {
    case 'high':
      return '#10b981';
    case 'medium':
      return '#f59e0b';
    case 'low':
      return '#ef4444';
    default:
      return '#6b7280';
  }
}

export function TrendChart({ studentId }: TrendChartProps) {
  const [data, setData] = useState<TrendData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTrendData();
  }, [studentId]);

  const fetchTrendData = async () => {
    try {
      const res = await fetch(`/api/analytics/student/${studentId}`);
      if (res.ok) {
        const result = await res.json();
        setData(result.sessions || []);
      }
    } catch (error) {
      console.error('Failed to fetch trend data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="text-gray-500">Loading trend data...</div>;
  }

  if (data.length === 0) {
    return <div className="text-gray-500">No assessment history available.</div>;
  }

  const allDimensions = Array.from(
    new Set(data.flatMap((d) => d.scores.map((s) => s.dimensionCode)))
  );

  const dimensionColors = [
    '#3b82f6', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899',
    '#10b981', '#6366f1', '#14b8a6', '#f59e0b', '#e11d48',
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-6">
        {allDimensions.map((dimCode, i) => (
          <div key={dimCode} className="flex items-center gap-2 text-sm">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: dimensionColors[i % dimensionColors.length] }}
            />
            <span className="text-gray-700 capitalize">{dimCode.replace(/_/g, ' ')}</span>
          </div>
        ))}
      </div>

      <div className="relative h-64 overflow-x-auto">
        <div className="absolute inset-0 flex items-end">
          {data.map((session) => (
            <div
              key={session.sessionId}
              className="flex-1 flex items-end justify-center gap-0.5 sm:gap-1"
            >
              {session.scores.map((score) => (
                <div
                  key={score.dimensionCode}
                  className="w-2 sm:w-4 rounded-t"
                  style={{
                    height: `${(score.rawScore / 30) * 100}%`,
                    backgroundColor: getBandColor(score.band),
                  }}
                  title={`${score.dimensionName}: ${score.rawScore} (${score.band})`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="absolute left-0 bottom-0 top-0 flex flex-col justify-between text-[10px] sm:text-xs text-gray-500">
          <span>30</span>
          <span>20</span>
          <span>10</span>
          <span>0</span>
        </div>
      </div>

      <div className="flex justify-between mt-2 text-[10px] sm:text-xs text-gray-500 overflow-x-auto">
        {data.map((session) => (
          <span key={session.sessionId} className="whitespace-nowrap">
            {new Date(session.completedAt).toLocaleDateString()}
          </span>
        ))}
      </div>
    </div>
  );
}
