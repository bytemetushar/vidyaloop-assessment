import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-indigo-50">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm">V</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-gray-900">Vidyaloop</span>
          </div>
          <nav className="flex items-center gap-3 sm:gap-6">
            <Link href="/assessment" className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors">
              Assessments
            </Link>
            <Link href="/dashboard" className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Discover Your <span className="text-blue-600">Potential</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto mb-6 sm:mb-10">
            AI-powered psychometric assessments that help students understand their
            personality, emotional balance, and growth areas with personalized,
            encouraging insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/assessment"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-base sm:text-lg"
            >
              Start Assessment
            </Link>
            <Link
              href="/dashboard"
              className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-base sm:text-lg"
            >
              View Dashboard
            </Link>
          </div>
        </section>

        {/* Assessments */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12">
            Two Assessments, One Goal
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                Personality Development Assessment
              </h3>
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
                Explore 5 key dimensions: Confidence, Self-Awareness, Decision-Making,
                Emotional Balance, and Drive. Get a complete picture of your
                personality strengths and growth areas.
              </p>
              <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500">
                <span>5 dimensions</span>
                <span className="text-gray-300">|</span>
                <span>30 questions</span>
                <span className="text-gray-300">|</span>
                <span>~12 min</span>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                Emotional Balance Assessment
              </h3>
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
                A deeper look at Stress Handling, Emotional Regulation, Resilience,
                Emotional Awareness, and Social Comfort. Understand your emotional
                well-being and coping patterns.
              </p>
              <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500">
                <span>5 dimensions</span>
                <span className="text-gray-300">|</span>
                <span>30 questions</span>
                <span className="text-gray-300">|</span>
                <span>~12 min</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-10 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-blue-100 text-sm sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto">
              Every student deserves personalized feedback about their growth.
              Take an assessment today and discover your unique strengths.
            </p>
            <Link
              href="/assessment"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-base sm:text-lg"
            >
              Take an Assessment
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 text-center text-gray-500 text-xs sm:text-sm">
          Vidyaloop Assessment Engine — AI-Powered Psychometric Assessments
        </div>
      </footer>
    </div>
  );
}
