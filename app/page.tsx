'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Features / Dimension details for interactive visualization
const PDA_DIMENSIONS = [
  { name: 'Confidence & Expression', score: 26, band: 'High', color: 'from-emerald-500 to-teal-400', pct: '86%' },
  { name: 'Self-Awareness', score: 23, band: 'High', color: 'from-blue-500 to-indigo-400', pct: '76%' },
  { name: 'Decision-Making Style', score: 18, band: 'Medium', color: 'from-amber-500 to-orange-400', pct: '60%' },
  { name: 'Emotional Balance', score: 15, band: 'Medium', color: 'from-yellow-500 to-amber-400', pct: '50%' },
  { name: 'Drive & Future Orientation', score: 28, band: 'High', color: 'from-purple-500 to-pink-400', pct: '93%' },
];

const EBA_DIMENSIONS = [
  { name: 'Stress Handling', score: 14, band: 'Medium', color: 'from-yellow-500 to-amber-400', pct: '46%' },
  { name: 'Emotional Regulation', score: 12, band: 'Low', color: 'from-rose-500 to-orange-400', pct: '40%' },
  { name: 'Resilience & Recovery', score: 22, band: 'Medium', color: 'from-amber-500 to-yellow-400', pct: '73%' },
  { name: 'Emotional Awareness', score: 25, band: 'High', color: 'from-emerald-500 to-teal-400', pct: '83%' },
  { name: 'Social & Emotional Comfort', score: 27, band: 'High', color: 'from-blue-500 to-indigo-400', pct: '90%' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'pda' | 'eba'>('pda');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dimensions = activeTab === 'pda' ? PDA_DIMENSIONS : EBA_DIMENSIONS;

  const faqs = [
    {
      q: "What makes Vidyaloop's assessments different from academic grades?",
      a: "While academic scores reflect specific subject knowledge, Vidyaloop assesses core developmental dimensions like confidence, resilience, decision-making, and stress handling. These non-academic skills shape future success, career readiness, and overall well-being as much as grades do."
    },
    {
      q: "How does the 'Adaptive Questioning' feature work?",
      a: "Our smart assessment engine uses an 'anchor-question' logic. It begins with three core questions per dimension. If a student's responses clearly indicate their score band (e.g., strong consensus in High or Low), the system skips remaining questions and statistically imputes the score. This cuts completion time by up to 30% while retaining 95%+ score reliability."
    },
    {
      q: "Is this assessment a clinical diagnostic tool?",
      a: "No. Vidyaloop is strictly a development and mentorship tool. It provides non-clinical, growth-oriented feedback designed to encourage students, highlight natural strengths, and provide actionable next steps. It is designed to empower, not diagnose."
    },
    {
      q: "What do schools and counselors get with the dashboard?",
      a: "School administrators and counselors get secure, high-level dashboards featuring cohort heatmaps, trend lines for repeat test-takers, and student-flagging alerts (e.g., when multiple low emotional balance markers appear) to prioritize counselor outreach and plan group intervention strategies."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-500 selection:text-white overflow-x-hidden relative">
      
      {/* Decorative Grid Background and Orbs */}
      <div className="absolute top-0 left-0 right-0 h-[650px] sm:h-[850px] bg-[linear-gradient(to_bottom,rgba(241,245,249,0.7),rgba(255,255,255,1))] -z-10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-full -z-10 pointer-events-none overflow-hidden">
        {/* Glowing orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-blue-300/20 blur-[80px] sm:blur-[120px] mix-blend-multiply animate-pulse" />
        <div className="absolute top-[15%] right-[-10%] w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] rounded-full bg-indigo-300/20 blur-[60px] sm:blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[20%] w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] rounded-full bg-purple-200/10 blur-[50px] sm:blur-[90px]" />
        
        {/* Soft grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Modern Glassmorphic Navbar */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/85 backdrop-blur-md shadow-sm border-slate-100 py-3' 
          : 'bg-transparent border-transparent py-4 sm:py-5'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5 group cursor-pointer">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200/50 group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M8 11h8" />
                <path d="M12 7v8" />
              </svg>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">Vidyaloop</span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-4">
            <Link 
              href="/assessment" 
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-all"
            >
              Assessments
            </Link>
            <Link 
              href="/dashboard" 
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-all"
            >
              Dashboard
            </Link>
            <Link 
              href="/assessment" 
              className="ml-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 active:scale-95 transition-all cursor-pointer"
            >
              Start Free Test
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-100 mt-3 pt-3 pb-4 px-4 space-y-2">
            <Link 
              href="/assessment" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-all"
            >
              Assessments
            </Link>
            <Link 
              href="/dashboard" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-all"
            >
              Dashboard
            </Link>
            <Link 
              href="/assessment" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg shadow-md transition-all text-center"
            >
              Start Free Test
            </Link>
          </div>
        )}
      </header>

      <main className="relative">
        
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-12 sm:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Hero Content (Left) */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100/80 rounded-full text-blue-700 text-[10px] sm:text-sm font-semibold animate-fade-in whitespace-normal">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              AI-Powered Non-Clinical Psychometrics
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.2] sm:leading-[1.1] break-words">
              Unlock Your True Potential: <br className="hidden sm:inline" />
              Beyond Grades, Into <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">Growth</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Vidyaloop empowers students with deeply personalized, encouraging insights into their unique strengths. Discover vital life skills—from confidence and self-awareness to stress resilience and future drive.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-1">
              <Link
                href="/assessment"
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
              >
                Start Your Free Assessment
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Explore Counselor Dashboard
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                </svg>
              </Link>
            </div>
            
            {/* Trust badge / Metrics */}
            <div className="pt-5 sm:pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-150/80 max-w-lg mx-auto lg:mx-0">
              <div className="text-center sm:text-left">
                <div className="text-lg sm:text-xl font-black text-slate-900">12 min</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">Avg. Completion Time</div>
              </div>
              <div className="border-x border-slate-200 px-4 text-center">
                <div className="text-lg sm:text-xl font-black text-slate-900">95%+</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">Score Reliability</div>
              </div>
              <div className="text-center sm:text-right">
                <div className="text-lg sm:text-xl font-black text-slate-900">Adaptive</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">Questioning Engine</div>
              </div>
            </div>
          </div>
          
          {/* Interactive Report Simulation Widget (Right) */}
          <div className="lg:col-span-5 relative w-full max-w-sm mx-auto lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-[2rem] rotate-2 scale-102 opacity-10 blur-xl pointer-events-none" />
            
            <div className="bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden relative">
              {/* Header Bar */}
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-4 sm:px-5 py-3 flex items-center justify-between text-white">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-[10px] sm:text-xs text-slate-400 font-mono ml-1">report.json</span>
                </div>
                <div className="text-[9px] font-bold px-1.5 py-0.5 bg-blue-500/25 border border-blue-500/30 text-blue-300 rounded">
                  AI
                </div>
              </div>
              
              {/* Report Tab Selector */}
              <div className="flex bg-slate-50 border-b border-slate-100 p-1.5 gap-1">
                <button
                  onClick={() => setActiveTab('pda')}
                  className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                    activeTab === 'pda'
                      ? 'bg-white text-blue-600 shadow-sm border border-slate-150'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Personality (PDA)
                </button>
                <button
                  onClick={() => setActiveTab('eba')}
                  className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                    activeTab === 'eba'
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-150'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Emotional (EBA)
                </button>
              </div>
              
              {/* Student Metadata Card */}
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="flex justify-between items-center gap-2">
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-slate-900 text-sm truncate">Aarav Sharma</h3>
                    <p className="text-[10px] text-slate-500 font-medium truncate">Grade 10 • Delhi Public School</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-[9px] font-extrabold px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-full inline-block">
                      Done
                    </span>
                    <p className="text-[8px] text-slate-400 font-mono mt-0.5">#VL-39281</p>
                  </div>
                </div>
              </div>

              {/* Interactive Dimension Score list */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>Dimension</span>
                  <span>Score</span>
                </div>
                
                {dimensions.map((dim, i) => (
                  <div key={i} className="space-y-1 group">
                    <div className="flex justify-between items-center text-[10px] sm:text-xs gap-2">
                      <span className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors truncate min-w-0">{dim.name}</span>
                      <span className="flex items-center gap-1 font-bold flex-shrink-0">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                          dim.band === 'High' 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : dim.band === 'Medium' 
                            ? 'bg-amber-50 text-amber-700' 
                            : 'bg-rose-50 text-rose-700'
                        }`}>
                          {dim.band}
                        </span>
                        <span className="text-slate-400 font-mono">{dim.score}/30</span>
                      </span>
                    </div>
                    {/* Visual Bar */}
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${dim.color} transition-all duration-1000 ease-out`}
                        style={{ width: dim.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Action Block Mockup */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-slate-100 px-4 py-3">
                <div className="flex gap-2 items-start">
                  <div className="p-1.5 bg-white rounded-lg border border-blue-100 shadow-sm text-blue-600 flex-shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-wide">AI Snapshot</h4>
                    <p className="text-[10px] text-slate-600 mt-0.5 leading-relaxed">
                      "Aarav shows strong {activeTab === 'pda' ? 'confidence and drive' : 'emotional awareness'} with emerging focus areas. Structured goal planning will build decision confidence."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </section>

        {/* Feature Highlights: Why Vidyaloop */}
        <section className="bg-white border-y border-slate-150 py-12 sm:py-20 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                Designed for <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Your Growth</span>: Uncover What Truly Drives You
              </h2>
              <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
                Unlike conventional tests, Vidyaloop is crafted by child development experts to deliver dynamic, compassionate insights that genuinely foster student growth and self-discovery.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {/* Benefit 1 */}
              <div className="bg-slate-50 rounded-2xl p-5 sm:p-7 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all space-y-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Encouraging Tone</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Every report is a personalized conversation, guaranteed by our advanced AI (v4.2). We speak in a positive, supportive voice, free from clinical jargon or distracting emojis, making insights genuinely relatable.
                </p>
              </div>

              {/* Benefit 2 */}
              <div className="bg-slate-50 rounded-2xl p-5 sm:p-7 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all space-y-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Adaptive Engine</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Combat assessment fatigue! Our smart engine intelligently adapts, often skipping redundant questions by statistically imputing clear scores. This saves up to 30% of student time without compromising accuracy.
                </p>
              </div>

              {/* Benefit 3 */}
              <div className="bg-slate-50 rounded-2xl p-5 sm:p-7 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all space-y-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Cross-Dimension Rules</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Uncover hidden connections in student behavior. Our engine identifies crucial patterns—like high drive with low stress handling, flagging potential burnout risks—and offers precisely tailored advice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Assessment Options Catalog */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">Your Path to Insight: Choose Your Assessment</h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Begin your transformative development journey today. Explore our tailored assessments, each available with junior and senior variants for precise relevance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            
            {/* Assessment Card 1 */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-md hover:shadow-xl hover:border-blue-200/50 hover:-translate-y-1 transition-all p-5 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Header Icon & Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">Core Assessment</span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">Personality Development (PDA)</h3>
                  </div>
                </div>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  A comprehensive mapping of a student's core growth personality parameters. Gain actionable insights on day-to-day engagement and learning behavior.
                </p>

                {/* Dimensions Listed */}
                <div className="space-y-3 mb-6 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Includes 5 Dimensions</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {['Confidence & Expression', 'Self-Awareness', 'Decision-Making Style', 'Emotional Balance', 'Drive & Future Orientation'].map((dim, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                        <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {dim}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specs & Button */}
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-4 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    30 items
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    ~12 mins (Adaptive)
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="text-emerald-600 font-bold">Recommended</span>
                </div>

                <Link
                  href="/assessment/pda"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 group cursor-pointer text-sm"
                >
                  Start Assessment
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Assessment Card 2 */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-md hover:shadow-xl hover:border-indigo-200/50 hover:-translate-y-1 transition-all p-5 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Header Icon & Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-indigo-600 uppercase bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">Deep Dive</span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">Emotional Balance (EBA)</h3>
                  </div>
                </div>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  A high-fidelity psychometric deep dive into coping mechanisms, emotional regulation, and social support. Gain insight on building resilient mindset habits under academic pressure.
                </p>

                {/* Dimensions Listed */}
                <div className="space-y-3 mb-6 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Includes 5 Sub-dimensions</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {['Stress Handling', 'Emotional Regulation', 'Resilience & Recovery', 'Emotional Awareness', 'Social & Emotional Comfort'].map((dim, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                        <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {dim}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specs & Button */}
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-4 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    30 items
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    ~12 mins (Adaptive)
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="text-indigo-600 font-bold">Deep Assessment</span>
                </div>

                <Link
                  href="/assessment/eba"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-500/10 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 group cursor-pointer text-sm"
                >
                  Start Assessment
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
            
          </div>
        </section>

        {/* Counselor Portal Feature Simulation Section */}
        <section className="bg-slate-900 text-white py-12 sm:py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
            
            {/* Heatmap/Dashboard simulation visual */}
            <div className="lg:col-span-5 order-2 lg:order-1 relative w-full max-w-md mx-auto">
              <div className="bg-slate-800 border border-slate-700/65 rounded-2xl p-4 sm:p-5 shadow-2xl relative overflow-hidden">
                {/* Simulated Heatmap Component Header */}
                <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-700/50">
                  <div>
                    <h4 className="text-sm font-extrabold text-white">Cohort Stress Heatmap</h4>
                    <p className="text-[10px] text-slate-400 font-medium">10th Grade Section A • 48 Students</p>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-700 border border-slate-600 rounded text-slate-300">
                    COUNSELOR VIEW
                  </span>
                </div>
                
                {/* Heatmap Grid Mock */}
                <div className="space-y-4">
                  {/* Heatmap Row 1 */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-bold">
                    <span className="text-left text-slate-400 col-span-1 sm:col-span-2 text-[11px] sm:text-xs truncate self-center">Rohit Sen</span>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 py-1.5 rounded">Med</span>
                    <span className="hidden sm:block bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                  </div>

                  {/* Heatmap Row 2 */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-bold">
                    <span className="text-left text-slate-400 col-span-1 sm:col-span-2 text-[11px] sm:text-xs truncate self-center">Sneha Roy</span>
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 py-1.5 rounded">Med</span>
                    <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 py-1.5 rounded">Low</span>
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 py-1.5 rounded">Med</span>
                    <span className="hidden sm:block bg-rose-500/20 text-rose-400 border border-rose-500/30 py-1.5 rounded">Low</span>
                  </div>

                  {/* Heatmap Row 3 */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-bold">
                    <span className="text-left text-slate-400 col-span-1 sm:col-span-2 text-[11px] sm:text-xs truncate self-center">Vikram Rao</span>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                    <span className="hidden sm:block bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 py-1.5 rounded">High</span>
                  </div>

                  {/* Heatmap Row 4 */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-bold">
                    <span className="text-left text-slate-400 col-span-1 sm:col-span-2 text-[11px] sm:text-xs truncate self-center">Anaya Gupta</span>
                    <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 py-1.5 rounded">Low</span>
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 py-1.5 rounded">Med</span>
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 py-1.5 rounded">Med</span>
                    <span className="hidden sm:block bg-rose-500/20 text-rose-400 border border-rose-500/30 py-1.5 rounded">Low</span>
                  </div>
                </div>
                
                {/* Simulated Counselor Alerts panel */}
                <div className="mt-5 pt-4 border-t border-slate-700/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-[10px] font-bold text-rose-400 tracking-wider uppercase">Auto-Flag Alerts (Non-clinical)</span>
                  </div>
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 text-xs text-rose-200">
                    <span className="font-bold">Anaya Gupta</span> flagged with <span className="underline">2+ Low Bands</span> in Emotional balance parameters (regulation & comfort). Priority counselor check-in suggested.
                  </div>
                </div>
              </div>
            </div>

            {/* Counselor Feature Texts (Right) */}
            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <span className="text-xs font-bold bg-blue-500/20 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-full uppercase tracking-wider">
                For Schools & Mentors
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                Empower Educators: Secure Analytics for Holistic Student Support
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Gain secure, privacy-compliant insights into student cohorts. Vidyaloop provides a unified platform for school counselors to access encrypted assessment data, empowering proactive support.
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/20 mt-0.5 flex-shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-sm">Track Individual Development Over Time</h4>
                    <p className="text-slate-400 text-xs sm:text-sm">Monitor students' progress across school terms to audit mentorship efficacy and ensure targeted intervention.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/20 mt-0.5 flex-shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-sm">Proactive Support: Automated Flagging</h4>
                    <p className="text-slate-400 text-xs sm:text-sm">Automatically identify students at stress boundaries, enabling proactive counselor interventions and timely support.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/20 mt-1 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-sm sm:text-base">Privacy-First Data Handling</h4>
                    <p className="text-slate-400 text-xs sm:text-sm">Strictly aligned with security standards: counselors can see only their registered school's student scores.</p>
                  </div>
                </li>
              </ul>
            </div>
            
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">Everything you need to know about Vidyaloop assessments.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = faqOpen === i;
              return (
                <div key={i} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden transition-all duration-200">
                  <button
                    onClick={() => setFaqOpen(isOpen ? null : i)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-800 hover:text-blue-600 transition-colors text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <svg 
                      className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-blue-500' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-[300px] border-t border-slate-50 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 py-5 text-slate-600 text-sm sm:text-base leading-relaxed bg-slate-50/50">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA (Ready to start) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 text-white shadow-2xl p-6 sm:p-12 text-center">
            
            {/* Ambient visual background highlights */}
            <div className="absolute top-[-30%] right-[-20%] w-[400px] h-[400px] rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
            
            <div className="relative max-w-2xl mx-auto space-y-4">
              <span className="text-xs font-extrabold tracking-widest text-indigo-200 bg-indigo-900/35 border border-indigo-400/20 px-3 py-1 rounded-full uppercase inline-block">
                Ignite Your Journey of Self-Discovery
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-[1.1]">
                Ready to Chart Your Personal Growth Blueprint?
              </h2>
              <p className="text-indigo-100 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                Start your first assessment instantly—no passwords or payments needed. Receive premium, AI-powered actionable insights in under 12 minutes, guiding your unique development path.
              </p>
              
              <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link
                  href="/assessment"
                  className="w-full sm:w-auto px-6 py-3 bg-white text-blue-700 hover:bg-slate-50 font-bold rounded-xl shadow-xl shadow-slate-900/10 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Start Assessment
                  <svg className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto px-6 py-3 bg-transparent hover:bg-white/10 border border-white/25 text-white font-bold rounded-xl active:scale-95 transition-all text-sm"
                >
                  View Sample Dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Modern Detailed Footer */}
      <footer className="bg-white border-t border-slate-150 py-12 sm:py-16 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pb-12">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M8 11h8" />
                  <path d="M12 7v8" />
                </svg>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Vidyaloop</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              Vidyaloop offers state-of-the-art non-clinical assessments, crafting personalized development and emotional resilience blueprints for students in Grades 8-12. Empowering young minds with clarity, confidence, and encouragement.
            </p>
          </div>
          
          {/* Column 2 */}
          <div className="space-y-3">
            <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Assessments</h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/assessment/pda" className="text-slate-500 hover:text-blue-600 transition-colors">
                  Personality Development
                </Link>
              </li>
              <li>
                <Link href="/assessment/eba" className="text-slate-500 hover:text-blue-600 transition-colors">
                  Emotional Balance
                </Link>
              </li>
              <li>
                <span className="text-slate-300 cursor-not-allowed">
                  Cognitive Styles (Coming Soon)
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Platform</h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/dashboard" className="text-slate-500 hover:text-blue-600 transition-colors">
                  Overview Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/school" className="text-slate-500 hover:text-blue-600 transition-colors">
                  Counselor Console
                </Link>
              </li>
              <li>
                <Link href="/README.md" className="text-slate-500 hover:text-blue-600 transition-colors">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Vidyaloop Inc. All rights reserved. 
          </div>
          <div className="flex gap-4 sm:gap-6 font-medium">
            <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
            <span>&middot;</span>
            <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
            <span>&middot;</span>
            <span className="hover:text-slate-600 cursor-pointer">Non-Diagnostic Agreement</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
