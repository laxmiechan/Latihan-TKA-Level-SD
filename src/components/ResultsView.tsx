import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  Printer,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import type { Question, QuizMode, Subject } from '../types';
import { getSubjectLabel } from '../data/subjects';
import { calculateQuizScore, formatTimer } from '../utils/quizLogic';
import { BimoMascot } from './BimoMascot';
import { ConfettiBurst, CountUp, InteractiveMascot } from './MotionBits';

interface ResultsViewProps {
  mode: QuizMode;
  subject: Subject | 'campuran';
  studentName: string;
  questions: Question[];
  answers: Record<string, string>;
  elapsedSeconds: number;
  onRetry: () => void;
  onBackHub: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  mode,
  subject,
  studentName,
  questions,
  answers,
  elapsedSeconds,
  onRetry,
  onBackHub,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(questions[0]?.id ?? null);
  const result = calculateQuizScore(questions, answers);

  const mood =
    result.percentage >= 75 ? 'celebrate' : result.percentage >= 50 ? 'happy' : 'thinking';

  return (
    <div className="min-h-screen bg-[#f7f9f6] dark:bg-[#0d1512] pb-16">
      <header className="relative overflow-hidden bg-teal-900 dark:bg-teal-950 text-white py-10 px-5 sm:px-8 border-b border-teal-800">
        {result.percentage >= 50 && (
          <ConfettiBurst
            triggerKey={`results-${result.percentage}-${elapsedSeconds}`}
            count={result.percentage >= 75 ? 32 : 18}
            spread="wide"
            className="absolute inset-0 z-10"
          />
        )}
        <div className="relative z-20 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-3">
            <div className="text-xs font-semibold text-teal-200">
              Laporan Hasil · {mode === 'diagnostik' ? 'Cek Kemampuan' : mode} ({getSubjectLabel(subject)})
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              {result.gradeLabel}
            </h1>
            <p className="text-teal-100 text-sm sm:text-base font-medium">
              Kerja bagus, <strong className="text-white">{studentName}</strong>! Kamu menjawab benar{' '}
              <strong className="text-white tabular-nums">
                {result.correctCount} dari {result.totalQuestions}
              </strong>{' '}
              soal dalam waktu <span className="tabular-nums font-mono">{formatTimer(elapsedSeconds)}</span>.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 pt-1">
              {[1, 2, 3].map((n) => (
                <Star
                  key={n}
                  style={{ animationDelay: `${n * 90}ms` }}
                  className={`w-7 h-7 animate-star-pop ${
                    n <= result.starsEarned
                      ? 'fill-amber-300 text-amber-400'
                      : 'text-white/30'
                  }`}
                />
              ))}
              <span className="ml-2 font-mono font-bold text-lg tabular-nums text-amber-300">
                +{result.starsEarned} bintang
              </span>
            </div>
          </div>

          <InteractiveMascot className="shrink-0">
            <BimoMascot mood={mood} size={160} />
          </InteractiveMascot>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 -mt-6 space-y-6">
        {/* Stat Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div
            style={{ animationDelay: '40ms' }}
            className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-4 text-center shadow-sm"
          >
            <div className="font-display font-extrabold text-3xl text-teal-700 dark:text-teal-300 tabular-nums">
              <CountUp to={result.percentage} durationMs={750} suffix="%" />
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Nilai Akhir
            </div>
          </div>
          <div
            style={{ animationDelay: '85ms' }}
            className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-4 text-center shadow-sm"
          >
            <div className="font-display font-extrabold text-3xl text-emerald-600 dark:text-emerald-400 tabular-nums">
              {result.correctCount}
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Benar
            </div>
          </div>
          <div
            style={{ animationDelay: '130ms' }}
            className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-4 text-center shadow-sm"
          >
            <div className="font-display font-extrabold text-3xl text-rose-600 dark:text-rose-400 tabular-nums">
              {result.incorrectCount}
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Salah
            </div>
          </div>
          <div
            style={{ animationDelay: '175ms' }}
            className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-4 text-center shadow-sm"
          >
            <div className="font-display font-extrabold text-3xl text-slate-600 dark:text-slate-300 tabular-nums">
              {result.unansweredCount}
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Kosong
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={onRetry}
            className="btn-tactile px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi Latihan
          </button>
          <button
            type="button"
            onClick={onBackHub}
            className="btn-tactile px-5 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-display font-bold text-sm flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Kembali ke Paket
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-tactile px-5 py-3 rounded-xl bg-white dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900 text-slate-700 dark:text-slate-200 font-display font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Cetak Laporan
          </button>
        </div>

        {/* Per-Topic Mastery Breakdown */}
        <section className="rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-6 shadow-sm space-y-4">
          <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
            Peta Penguasaan Materi
          </h2>
          <div className="space-y-3">
            {result.breakdown.map((b) => {
              const barColor =
                b.status === 'kuat'
                  ? 'bg-emerald-500'
                  : b.status === 'cukup'
                    ? 'bg-amber-500'
                    : 'bg-rose-500';
              const statusText =
                b.status === 'kuat'
                  ? 'Kuat'
                  : b.status === 'cukup'
                    ? 'Cukup'
                    : 'Perlu Latihan';
              return (
                <div key={b.topicId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {b.topicLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                      {b.correct}/{b.total} · {statusText}
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`animate-bar-grow h-full rounded-full ${barColor}`}
                      style={{ width: `${Math.max(6, b.percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Question Review */}
        <section className="rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-6 shadow-sm space-y-4">
          <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
            Pembahasan Lengkap
          </h2>

          <div className="divide-y divide-slate-100 dark:divide-emerald-950">
            {questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctOptionId;
              const isExpanded = expandedId === q.id;
              return (
                <div key={q.id} className="py-3 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="w-full flex items-center justify-between gap-3 text-left py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                          Soal {idx + 1}: {q.topicLabel}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Jawabanmu: <strong>{userAns ?? 'Kosong'}</strong> · Kunci:{' '}
                          <strong className="text-emerald-600 dark:text-emerald-400">
                            {q.correctOptionId}
                          </strong>
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-2 rounded-2xl bg-[#f7f9f6] dark:bg-[#1a2923] border border-slate-200/80 dark:border-emerald-900 p-4 space-y-2.5 text-sm">
                      <p className="font-semibold text-slate-800 dark:text-slate-100">
                        {q.questionText}
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-200">
                        {q.explanationSteps.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ol>
                      <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                        Tips Bimo: {q.bimoTip}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
