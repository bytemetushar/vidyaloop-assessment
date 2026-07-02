import Link from 'next/link';

const ASSESSMENTS = [
  {
    code: 'pda',
    name: 'Personality Development Assessment',
    description: 'Explore your confidence, self-awareness, decision-making, emotional balance, and drive.',
    dimensions: 5,
    questions: 30,
  },
  {
    code: 'eba',
    name: 'Emotional Balance Assessment',
    description: 'A deeper look at your stress handling, emotional regulation, resilience, awareness, and social comfort.',
    dimensions: 5,
    questions: 30,
  },
];

export default function AssessmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Choose Your Assessment
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Select an assessment to begin your personal development journey.
            Each assessment takes about 10-15 minutes to complete.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {ASSESSMENTS.map((assessment) => (
            <Link
              key={assessment.code}
              href={`/assessment/${assessment.code}`}
              className="block p-6 sm:p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all"
            >
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                {assessment.name}
              </h2>
              <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">{assessment.description}</p>
              <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {assessment.dimensions} dimensions
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {assessment.questions} questions
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
