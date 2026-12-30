import React from 'react';
import { ArrowRight, ChevronLeft, Clock, Zap } from 'lucide-react';
import { QUICK_TIPS } from '../data/curriculum';
import { getSubjectLabel } from '../data/subjects';
import { SpotlightCard } from './MotionBits';

interface QuickTipsViewProps {
  onBackHub: () => void;
  onStartQuiz: () => void;
}

const ACCENT_LINE = {
  sky: 'text-teal-700 dark:text-teal-400',
  amber: 'text-amber-700 dark:text-amber-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  teal: 'text-teal-700 dark:text-teal-300',
  rose: 'text-rose-700 dark:text-rose-300',
  indigo: 'text-indigo-700 dark:text-indigo-300',
};

export const QuickTipsView: React.FC<QuickTipsViewProps> = ({ onBackHub, onStartQuiz }) => (
  <div className="min-h-screen bg-[#f7f9f6] dark:bg-[#0d1512] pb-16">
    <header className="sticky top-0 z-30 bg-[#f7f9f6]/95 dark:bg-[#0d1512]/95 backdrop-blur-md border-b border-slate-200 dark:border-emerald-950">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHub}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Ruang Belajar
        </button>
        <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
          Trik Jitu Bimo
        </span>
      </div>
    </header>

    <main className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 space-y-8">
      <div className="max-w-xl space-y-2">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
          {QUICK_TIPS.length} trik cepat untuk 5 mata pelajaran
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Ringkasan rumus inti dan contoh pengerjaan langsung supaya lebih hemat waktu saat ujian.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {QUICK_TIPS.map((tip, idx) => (
          <SpotlightCard
            key={tip.id}
            className="rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className={ACCENT_LINE[tip.color]}>
                  0{idx + 1} · {getSubjectLabel(tip.subject).replace(' SD', '')}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {tip.durationLabel}
                </span>
              </div>

              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white leading-snug">
                {tip.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {tip.summary}
              </p>

              <div className="rounded-xl bg-[#f3f7f5] dark:bg-[#1a2923] border border-slate-200/80 dark:border-emerald-900/70 px-3.5 py-2.5 text-center font-mono font-bold text-xs sm:text-sm text-teal-800 dark:text-teal-300">
                {tip.formula}
              </div>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {tip.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-emerald-950 text-xs font-mono text-slate-600 dark:text-slate-300">
              {tip.example}
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="rounded-2xl bg-teal-900 dark:bg-teal-950 text-white p-6 flex flex-wrap items-center justify-between gap-4 border border-teal-800">
        <div className="flex items-center gap-3">
          <Zap className="w-5 h-5 text-amber-300 shrink-0" />
          <div>
            <div className="font-display font-bold text-base">
              Langsung uji trik ini di soal latihan
            </div>
            <div className="text-xs text-teal-200">
              Kerjakan 5 soal di Mode Belajar dengan pembahasan langsung.
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="btn-tactile px-5 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-display font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
        >
          Mulai Mode Belajar
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  </div>
);
