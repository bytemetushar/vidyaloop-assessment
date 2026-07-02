'use client';

import Link from 'next/link';

const ASSESSMENTS = [
  {
    code: 'pda',
    name: 'Personality Development Assessment',
    tag: 'Core Framework',
    description: 'Explore the fundamental personality drivers that govern your daily learning, social interactions, and personal agency. Ideal for obtaining a complete 360-degree development map.',
    color: 'from-blue-600 to-indigo-600',
    lightColor: 'bg-blue-50/75 border-blue-100',
    badgeColor: 'bg-blue-100 text-blue-800',
    iconColor: 'text-blue-600',
    dimensionsList: [
      { name: 'Confidence & Expression', desc: 'Assertiveness and communication comfort' },
      { name: 'Self-Awareness', desc: 'Understanding of own patterns and behaviors' },
      { name: 'Decision-Making Style', desc: 'How choices are analyzed and made' },
      { name: 'Emotional Balance', desc: 'Internal stability and coping levels' },
      { name: 'Drive & Future Orientation', desc: 'Motivation, agency, and goal alignment' }
    ],
    time: '~12 min',
    items: '30 items',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  },
  {
    code: 'eba',
    name: 'Emotional Balance Assessment',
    tag: 'Deep Psychometric Dive',
    description: 'A deep-dive investigation into core emotional regulation parameters, resilience mechanisms, and stress coping styles. Highly recommended for guidance on managing exam anxiety and peer comfort.',
    color: 'from-indigo-600 to-purple-600',
    lightColor: 'bg-indigo-50/75 border-indigo-100',
    badgeColor: 'bg-indigo-100 text-indigo-800',
    iconColor: 'text-indigo-600',
    dimensionsList: [
      { name: 'Stress Handling', desc: 'Ability to function effectively under academic pressure' },
      { name: 'Emotional Regulation', desc: 'Healthy processing of immediate emotional triggers' },
      { name: 'Resilience & Recovery', desc: 'Pace of recovery from setbacks and disappointments' },
      { name: 'Emotional Awareness', desc: 'Accuracy in identifying internal emotional states' },
      { name: 'Social & Emotional Comfort', desc: 'Security in group and interpersonal settings' }
    ],
    time: '~12 min',
    items: '30 items',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
];

export default function AssessmentPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative overflow-hidden selection:bg-blue-500 selection:text-white pb-16">
      
      {/* Background Decorative Patterns */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-blue-50/40 via-white to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] left-[-10%] w-[450px] h-[450px] rounded-full bg-blue-300/15 blur-[100px]" />
        <div className="absolute top-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-300/15 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      {/* Mini Header / Navigation Bar */}
      <header className="border-b border-slate-100 bg-white/70 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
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
            href="/" 
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back Home
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        
        {/* Page Title Intro */}
        <div className="text-center mb-12 sm:mb-16 space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-extrabold bg-blue-150 text-blue-700 border border-blue-200/60 px-3 py-1 rounded-full uppercase tracking-wider">
            Vidyaloop Assessments
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            Choose Your Development Pathway
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
            Select an assessment to start. Each assessment uses smart adaptive stopping logic to complete in ~12 minutes while maintaining strict psychometric reliability.
          </p>
        </div>

        {/* Dynamic Card Display */}
        <div className="space-y-10">
          {ASSESSMENTS.map((assessment) => (
            <div 
              key={assessment.code}
              className="bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all overflow-hidden grid lg:grid-cols-12 gap-0"
            >
              
              {/* Left Column (Details) */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${assessment.lightColor} border flex items-center justify-center ${assessment.iconColor} shadow-sm flex-shrink-0`}>
                      {assessment.icon}
                    </div>
                    <div>
                      <span className={`text-[10px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded ${assessment.badgeColor}`}>
                        {assessment.tag}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{assessment.name}</h2>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {assessment.description}
                  </p>
                </div>

                {/* Specific features / specifications */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-500 border-t border-slate-100/80 pt-5">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-600">
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    {assessment.items}
                  </span>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span className="flex items-center gap-1.5 font-semibold text-slate-600">
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {assessment.time}
                  </span>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span className="text-emerald-600 font-extrabold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    AI Reports Active
                  </span>
                </div>
              </div>

              {/* Right Column (Dimension breakdown details list) */}
              <div className="lg:col-span-5 bg-slate-50/50 border-t lg:border-t-0 lg:border-l border-slate-100 p-5 sm:p-10 flex flex-col justify-between space-y-6 sm:space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Dimensions Explored</h3>
                  <div className="space-y-3.5">
                    {assessment.dimensionsList.map((dim, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 mt-0.5 flex-shrink-0">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-800">{dim.name}</h4>
                          <p className="text-[11px] sm:text-xs text-slate-500 leading-tight mt-0.5">{dim.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/assessment/${assessment.code}`}
                  className={`w-full py-3.5 bg-gradient-to-r ${assessment.color} text-white font-bold rounded-2xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base cursor-pointer`}
                >
                  Start {assessment.code.toUpperCase()} Test
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* Safety / Compliance Notice Block */}
        <div className="mt-14 bg-amber-50 border border-amber-150/70 rounded-2xl p-3 sm:p-6 flex gap-3 items-start max-w-3xl mx-auto">
          <div className="p-2 bg-white rounded-xl border border-amber-200 shadow-sm text-amber-600 flex-shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-amber-900 uppercase tracking-wide">Non-Clinical & Encouragement Oriented Guidance</h4>
            <p className="text-xs text-amber-800 leading-relaxed mt-1">
              Vidyaloop assessments are designed purely for development and mentoring support. They are not clinical diagnostic tests. We strive to provide students with a reassuring and positive framework to explore their natural competencies.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
