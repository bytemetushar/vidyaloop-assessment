import { CohortHeatmap } from '@/components/dashboard/cohort-heatmap';
import { FlaggedStudents } from '@/components/dashboard/flagged-students';

export default function SchoolDashboardPage() {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">School Cohort Dashboard</h1>

      <div className="mb-6 sm:mb-8">
        <CohortHeatmap />
      </div>

      <div>
        <FlaggedStudents />
      </div>
    </div>
  );
}
