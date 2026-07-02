'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function AssessmentIntroPage() {
  const router = useRouter();
  const params = useParams();
  const assessmentId = params.assessmentId as string;

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  const assessmentInfo: Record<string, { name: string; tag: string; description: string; theme: string; color: string }> = {
    pda: {
      name: 'Personality Development Assessment',
      tag: 'Core Framework',
      description: 'personality strengths, personal agency, and areas for supportive growth',
      theme: 'from-blue-600 to-indigo-600',
      color: 'blue'
    },
    eba: {
      name: 'Emotional Balance Assessment',
      tag: 'Deep Psychometric Dive',
      description: 'emotional well-being, coping strategies, and pressure resilience patterns',
      theme: 'from-indigo-600 to-purple-600',
      color: 'indigo'
    },
  };

  const info = assessmentInfo[assessmentId];

  if (!info) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center bg-white border border-slate-100 p-8 rounded-3xl shadow-lg max-w-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-lg font-black text-slate-900 mb-2">Assessment Not Found</h2>
          <p className="text-slate-500 text-sm mb-6">The evaluation link you have followed does not exist or has been moved.</p>
          <Link href="/assessment" className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow-md shadow-blue-500/15 hover:bg-blue-700 transition-colors inline-block text-sm">
            Go Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    const ageNum = parseInt(age);
    if (!age || isNaN(ageNum) || ageNum < 10 || ageNum > 25) {
      setError('Please enter a valid age (10-25)');
      return;
    }
    setError('');
    sessionStorage.setItem('assessment_user', JSON.stringify({ name: name.trim(), age: ageNum }));
    router.push(`/assessment/${assessmentId}/take`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative overflow-hidden selection:bg-blue-500 selection:text-white pb-16">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-blue-50/30 via-white to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] left-[-10%] w-[450px] h-[450px] rounded-full bg-blue-300/10 blur-[100px]" />
        <div className="absolute top-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-300/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      {/* Mini Header / Navigation Bar */}
      <header className="border-b border-slate-100 bg-white/70 backdrop-blur-md sticky top-0 z-30 mb-8 sm:mb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M8 11h8" />
                <path d="M12 7v8" />
              </svg>
            </div>
            <span className="text-lg font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">Vidyaloop</span>
          </Link>
          
          <Link 
            href="/assessment" 
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Catalog
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-100 rounded-[2.2rem] shadow-xl overflow-hidden">
          
          {/* Accent Header Banner */}
          <div className={`bg-gradient-to-r ${info.theme} p-6 sm:p-8 text-white text-center sm:text-left relative`}>
            {/* Ambient bubble elements */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
            <span className="text-[10px] font-extrabold tracking-widest text-indigo-100 bg-black/15 border border-white/10 px-2.5 py-1 rounded-full uppercase inline-block mb-3">
              {info.tag}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {info.name}
            </h1>
          </div>

          <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Welcome! This assessment will help evaluate your <strong className="text-slate-800 font-semibold">{info.description}</strong>. There are no right or wrong answers, just your genuine perspectives.
            </p>

            {/* What to expect card info panel */}
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 sm:p-6 space-y-4">
              <h2 className="font-extrabold text-blue-900 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                What to expect during the session:
              </h2>
              
              <ul className="space-y-3.5 text-blue-800 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5 font-medium">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>5 key dimensions with a total of 30 Likert-scale questions</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Smart adaptive questioning minimizes assessment length (~12 mins)</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>AI prompt versions (v4.2) adjust vocabulary tone to match your exact age</span>
                </li>
              </ul>
            </div>

            {/* Note callout */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3.5 items-start">
              <div className="w-5 h-5 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-600 flex-shrink-0 mt-0.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Honest Answers Only:</strong> There are no right or wrong selections. Answer as you truly operate, not how you think you "should" answer, to get a truly supportive blueprint.
              </p>
            </div>

            {/* Personal Details Form Section */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Provide Onboarding Details</h3>
              
              <div className="grid sm:grid-cols-12 gap-4">
                {/* Full Name input */}
                <div className="sm:col-span-8">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm sm:text-base text-slate-800 font-semibold placeholder-slate-400"
                  />
                </div>
                
                {/* Age input */}
                <div className="sm:col-span-4">
                  <label htmlFor="age" className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">
                    Age (10 - 25)
                  </label>
                  <input
                    type="number"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="E.g., 16"
                    min={10}
                    max={25}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl focus:ring-4 focus:ring-blue-100 outline-none transition-all text-sm sm:text-base text-slate-800 font-semibold placeholder-slate-400"
                  />
                </div>
              </div>
              
              {error && (
                <div className="text-rose-600 text-xs font-bold flex items-center gap-1.5 bg-rose-50 border border-rose-100 rounded-xl p-3">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  {error}
                </div>
              )}
            </div>

            {/* Launch CTA */}
            <button
              onClick={handleStart}
              className={`w-full py-3 sm:py-4 bg-gradient-to-r ${info.theme} text-white font-bold rounded-xl sm:rounded-2xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base cursor-pointer`}
            >
              Begin Evaluation Session
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
