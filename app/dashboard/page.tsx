export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
          <div className="text-xs sm:text-sm text-gray-500 mb-1">Total Assessments</div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900">--</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
          <div className="text-xs sm:text-sm text-gray-500 mb-1">Students Assessed</div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900">--</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
          <div className="text-xs sm:text-sm text-gray-500 mb-1">Completion Rate</div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900">--%</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Quick Actions</h2>
        <div className="space-y-2 sm:space-y-3">
          <a
            href="/dashboard/school"
            className="block p-3 sm:p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <div className="font-medium text-gray-900 text-sm sm:text-base">View School Cohort</div>
            <div className="text-xs sm:text-sm text-gray-500">See heatmap and flagged students</div>
          </a>
          <a
            href="/assessment"
            className="block p-3 sm:p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <div className="font-medium text-gray-900 text-sm sm:text-base">Take Assessment</div>
            <div className="text-xs sm:text-sm text-gray-500">Start a new PDA or EBA assessment</div>
          </a>
        </div>
      </div>
    </div>
  );
}
