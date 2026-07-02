'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

export default function AssessmentIntroPage() {
  const router = useRouter();
  const params = useParams();
  const assessmentId = params.assessmentId as string;

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  const assessmentInfo: Record<string, { name: string; description: string }> = {
    pda: {
      name: 'Personality Development Assessment',
      description: 'personality strengths and areas for growth',
    },
    eba: {
      name: 'Emotional Balance Assessment',
      description: 'emotional well-being and coping patterns',
    },
  };

  const info = assessmentInfo[assessmentId];

  if (!info) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">Assessment not found</p>
          <a href="/assessment" className="text-blue-600 font-medium">Go Back</a>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!age || parseInt(age) < 10 || parseInt(age) > 25) {
      setError('Please enter a valid age (10-25)');
      return;
    }
    setError('');
    sessionStorage.setItem('assessment_user', JSON.stringify({ name: name.trim(), age: parseInt(age) }));
    router.push(`/assessment/${assessmentId}/take`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            {info.name}
          </h1>

          <div className="mb-6 sm:mb-8">
            <p className="text-gray-600 mb-4 sm:mb-6">
              This assessment will help you understand your{' '}
              {info.description}.
            </p>

            <div className="bg-blue-50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="font-semibold text-blue-900 mb-3">What to expect:</h2>
              <ul className="space-y-2 text-blue-800 text-sm sm:text-base">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  5 dimensions with 6 questions each
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Questions tailored to your age group
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Approximately 10-15 minutes to complete
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  AI-generated personalized report based on your age
                </li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
              <p className="text-xs sm:text-sm text-amber-800">
                <strong>Note:</strong> There are no right or wrong answers.
                Answer honestly based on how you truly feel.
              </p>
            </div>

            {/* Name and Age Input */}
            <div className="space-y-3 sm:space-y-4">
              <h2 className="font-semibold text-gray-900">Tell us about yourself</h2>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-base"
                />
              </div>
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Age
                </label>
                <input
                  type="number"
                  id="age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter your age"
                  min={10}
                  max={25}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-base"
                />
              </div>
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
            </div>
          </div>

          <button
            onClick={handleStart}
            className="block w-full text-center py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-base"
          >
            Start Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
