'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { QuestionCard } from '@/components/assessment/question-card';
import { ProgressBar } from '@/components/assessment/progress-bar';
import type { AssessmentSchema, QuestionSchema, AnswerPayload } from '@/lib/types';

interface StudentInfo {
  name: string;
  age: number;
}

interface FlatQuestion {
  question: QuestionSchema;
  dimensionIndex: number;
  dimensionName: string;
}

export default function TakeAssessmentPage() {
  const router = useRouter();
  const pathname = usePathname();
  const parts = pathname.split('/').filter(Boolean);
  const assessmentId = parts[1] || '';

  const [assessment, setAssessment] = useState<AssessmentSchema | null>(null);
  const [sessionId, setSessionId] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [questionTexts, setQuestionTexts] = useState<Record<string, string>>({});
  const [likertOptions, setLikertOptions] = useState<string[]>([]);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);

  useEffect(() => {
    if (!assessmentId) return;

    const stored = sessionStorage.getItem('assessment_user');
    if (!stored) {
      setErrorMsg('Please fill in your details first');
      setStatus('error');
      return;
    }

    const userInfo: StudentInfo = JSON.parse(stored);
    setStudentInfo(userInfo);

    setGeneratingQuestions(true);
    fetch(`/api/assessments/${assessmentId}/generate-questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: userInfo.name, age: userInfo.age }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to generate questions');
        return data;
      })
      .then((data) => {
        setSessionId(data.sessionId);
        setAssessment(data.assessment);
        setLikertOptions(data.likertOptions || [
          'Strongly Disagree',
          'Disagree',
          'Neutral',
          'Agree',
          'Strongly Agree',
        ]);

        const qTexts: Record<string, string> = {};
        data.assessment.dimensions.forEach((dim: { questions: { id: string; text: string }[] }) => {
          dim.questions.forEach((q: { id: string; text: string }) => {
            qTexts[q.id] = q.text;
          });
        });
        setQuestionTexts(qTexts);
        setGeneratingQuestions(false);
        setStatus('ready');
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setGeneratingQuestions(false);
        setStatus('error');
      });
  }, [assessmentId]);

  const flatQuestions: FlatQuestion[] = useMemo(() => {
    if (!assessment) return [];
    const questions: FlatQuestion[] = [];
    assessment.dimensions.forEach((dim, dimIdx) => {
      dim.questions.forEach((q) => {
        questions.push({
          question: q,
          dimensionIndex: dimIdx,
          dimensionName: dim.name,
        });
      });
    });
    return questions;
  }, [assessment]);

  const totalQuestions = flatQuestions.length;
  const currentQuestion = flatQuestions[currentIndex];
  const q = currentQuestion?.question;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  const dimensionProgress = useMemo(() => {
    if (!assessment) return [];
    return assessment.dimensions.map((dim, idx) => {
      const answered = dim.questions.filter((q) => answers[q.id] !== undefined).length;
      return {
        name: dim.name,
        total: dim.questions.length,
        answered,
        isCurrent: currentQuestion?.dimensionIndex === idx,
      };
    });
  }, [assessment, answers, currentQuestion]);

  const goNext = useCallback(() => {
    if (!q || !answers[q.id]) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [q, answers, currentIndex, totalQuestions]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const doSubmit = useCallback(async () => {
    if (!assessment) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const payloads: AnswerPayload[] = [];
      for (const d of assessment.dimensions) {
        for (const question of d.questions) {
          payloads.push({ questionId: question.id, value: answers[question.id] || 3 });
        }
      }

      const res = await fetch(`/api/assessments/${assessmentId}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          answers: payloads,
          studentInfo,
          questions: questionTexts,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Submission failed');
        setIsSubmitting(false);
        return;
      }
      if (data.report) {
        localStorage.setItem(`report_${sessionId}`, JSON.stringify(data.report));
      }
      sessionStorage.removeItem('assessment_user');
      router.push(`/assessment/result/${sessionId}`);
    } catch (e) {
      setSubmitError(`Network error: ${e instanceof Error ? e.message : 'Unknown'}`);
      setIsSubmitting(false);
    }
  }, [assessment, assessmentId, sessionId, answers, studentInfo, questionTexts, router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status !== 'ready' || isSubmitting) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        if (q && answers[q.id]) {
          if (isLast) {
            doSubmit();
          } else {
            goNext();
          }
        }
      } else if (e.key === 'Backspace' && !isFirst) {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status, isSubmitting, answers, q, isFirst, isLast, goNext, goPrev, doSubmit]);

  if (status === 'loading' || generatingQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
        <div className="text-center">
          <div className="mb-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
          <p className="text-gray-600 font-medium text-sm sm:text-base">
            {generatingQuestions
              ? 'Generating personalized questions...'
              : 'Loading assessment...'}
          </p>
          {generatingQuestions && studentInfo && (
            <p className="text-xs sm:text-sm text-gray-500 mt-2">
              Tailoring questions for {studentInfo.name}, age {studentInfo.age}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (status === 'error' || !assessment || !currentQuestion || !q) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">{errorMsg || 'Failed to load'}</p>
          <a href="/assessment" className="text-blue-600 font-medium hover:underline">Go Back</a>
        </div>
      </div>
    );
  }

  const setAnswer = (val: number) => setAnswers((prev) => ({ ...prev, [q.id]: val }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-3xl mx-auto px-4 py-4 sm:py-6">
        {/* Header */}
        {studentInfo && (
          <div className="mb-3 sm:mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs sm:text-sm font-bold">
                  {studentInfo.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-xs sm:text-sm text-gray-600 truncate">
                {studentInfo.name}, age {studentInfo.age}
              </span>
            </div>
            <span className="text-xs sm:text-sm text-gray-500 flex-shrink-0 hidden sm:block">
              {assessment.name}
            </span>
          </div>
        )}

        {/* Progress */}
        <div className="mb-4 sm:mb-6">
          <ProgressBar current={currentIndex + 1} total={totalQuestions} />
        </div>

        {/* Dimension tabs */}
        <div className="mb-4 sm:mb-6 flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {dimensionProgress.map((dim, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap transition-all flex-shrink-0 ${
                dim.isCurrent
                  ? 'bg-blue-600 text-white font-medium'
                  : dim.answered === dim.total
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              <span className="hidden sm:inline">{dim.name}</span>
              <span className="sm:hidden">{dim.name.split(' ')[0]}</span>
              <span className={`text-[10px] sm:text-xs px-1 sm:px-1.5 py-0.5 rounded-full ${
                dim.isCurrent
                  ? 'bg-blue-500 text-white'
                  : dim.answered === dim.total
                  ? 'bg-green-200 text-green-800'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {dim.answered}/{dim.total}
              </span>
            </div>
          ))}
        </div>

        {/* Current dimension badge */}
        <div className="mb-2 sm:mb-3">
          <span className="inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 bg-blue-100 text-blue-700 text-xs sm:text-sm font-medium rounded-full">
            {currentQuestion.dimensionName}
          </span>
        </div>

        {/* Question */}
        <QuestionCard
          key={q.id}
          question={q}
          value={answers[q.id] || null}
          onChange={setAnswer}
          disabled={isSubmitting}
          likertOptions={likertOptions}
        />

        {/* Error */}
        {submitError && (
          <div className="mt-3 sm:mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs sm:text-sm">
            {submitError}
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
          <button
            onClick={goPrev}
            disabled={isFirst || isSubmitting}
            className="flex-1 py-2.5 sm:py-3 px-4 sm:px-6 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
          >
            Previous
          </button>
          <button
            onClick={isLast ? doSubmit : goNext}
            disabled={!answers[q.id] || isSubmitting}
            className="flex-1 py-2.5 sm:py-3 px-4 sm:px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="hidden sm:inline">Generating Report...</span>
                <span className="sm:hidden">Generating...</span>
              </span>
            ) : isLast ? (
              'Submit'
            ) : (
              'Next'
            )}
          </button>
        </div>

        {/* Keyboard hint - hidden on mobile */}
        <p className="text-center text-xs text-gray-400 mt-4 hidden sm:block">
          Press Enter to continue, Backspace to go back
        </p>
      </div>
    </div>
  );
}
