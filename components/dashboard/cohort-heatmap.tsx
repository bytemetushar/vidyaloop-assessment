'use client';

import { useState, useEffect } from 'react';

interface CohortData {
  studentId: string;
  studentName: string;
  dimensions: {
    code: string;
    name: string;
    band: string;
    rawScore: number;
  }[];
}

function getBandColor(band: string): string {
  switch (band) {
    case 'high':
      return 'bg-green-100 text-green-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export function CohortHeatmap() {
  const [data, setData] = useState<CohortData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCohortData();
  }, []);

  const fetchCohortData = async () => {
    try {
      const res = await fetch('/api/analytics/cohort');
      if (res.ok) {
        const result = await res.json();
        setData(result.students || []);
      }
    } catch (error) {
      console.error('Failed to fetch cohort data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="text-gray-500">Loading cohort data...</div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cohort Heatmap</h2>
        <p className="text-gray-500">No assessment data available yet.</p>
      </div>
    );
  }

  const allDimensionCodes = Array.from(
    new Set(data.flatMap((d) => d.dimensions.map((dim) => dim.code)))
  );

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 overflow-x-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Cohort Heatmap</h2>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
            {allDimensionCodes.map((code) => (
              <th key={code} className="text-center py-3 px-4 font-medium text-gray-700 capitalize">
                {code.replace(/_/g, ' ')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((student) => (
            <tr key={student.studentId} className="border-b border-gray-100">
              <td className="py-3 px-4 text-sm text-gray-900">{student.studentName}</td>
              {allDimensionCodes.map((code) => {
                const dim = student.dimensions.find((d) => d.code === code);
                return (
                  <td key={code} className="text-center py-3 px-4">
                    {dim ? (
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getBandColor(dim.band)}`}>
                        {dim.rawScore}
                      </span>
                    ) : (
                      <span className="text-gray-400">--</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
