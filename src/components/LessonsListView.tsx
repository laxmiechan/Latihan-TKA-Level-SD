import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FlaskConical,
  Globe,
  Lightbulb,
  Parentheses,
  Ruler,
  Shapes,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Lesson, Subject } from '../types';
import { LESSONS } from '../data/curriculum';
import { SUBJECT_LIST } from '../data/subjects';
import { SpotlightCard } from './MotionBits';

interface LessonsListViewProps {
  completedLessons: string[];
  sfxOn: boolean;
  onToggleSfx: () => void;
  onBackHub: () => void;
  onSelectLesson: (lesson: Lesson) => void;
}

const ACCENT_ICON_BG: Record<Lesson['colorScheme'], string> = {
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  sky: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  teal: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
  violet: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  rose: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
  indigo: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
};

const ICON_MAP: Record<Lesson['iconGlyph'], React.ReactNode> = {
  ops: <Parentheses className="w-5 h-5" strokeWidth={2.3} />,
  ruler: <Ruler className="w-5 h-5" strokeWidth={2.1} />,
  shape: <Shapes className="w-5 h-5" strokeWidth={2.1} />,
  eyes: <Eye className="w-5 h-5" strokeWidth={2.1} />,
  tally: <BarChart3 className="w-5 h-5" strokeWidth={2.1} />,
  book: <BookOpen className="w-5 h-5" strokeWidth={2.1} />,
  spark: <Sparkles className="w-5 h-5" strokeWidth={2.1} />,
  flask: <FlaskConical className="w-5 h-5" strokeWidth={2.1} />,
  globe: <Globe className="w-5 h-5" strokeWidth={2.1} />,
  shield: <ShieldCheck className="w-5 h-5" strokeWidth={2.1} />,
};

export const LessonsListView: React.FC<LessonsListViewProps> = ({
  completedLessons,
  sfxOn,
  onToggleSfx,
  onBackHub,
  onSelectLesson,
}) => {
  const [filter, setFilter] = useState<'semua' | Subject>('semua');
  const visibleLessons =
    filter === 'semua' ? LESSONS : LESSONS.filter((l) => l.subject === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512]">
      <header className="sticky top-0 z-30 bg-[#f7f9f6]/92 dark:bg-[#0d1512]/92 backdrop-blur-md border-b border-slate-200/80 dark:border-emerald-950">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Kembali ke Ruang Belajar"
              onClick={onBackHub}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Ruang Belajar
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              /
            </span>
            <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
              Bimo Menjelaskan
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxOn ? 'Matikan suara' : 'Nyalakan suara'}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
          >
            {sfxOn ? <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-300" /> : <VolumeX className="w-4 h-4 opacity-60" />}
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-8">
        <div className="flex flex-col gap-5">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              5 Mata Pelajaran · {LESSONS.length} Materi Visual Kelas 5–6 SD
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white text-balance">
              Pilih materi untuk dipelajari langkah demi langkah
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Setiap bab dilengkapi rangkuman konsep dan ditutup satu soal latihan mini berhadiah bintang.
            </p>
          </div>

          <div
            className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1 -mb-1"
            role="tablist"
            aria-label="Filter mata pelajaran materi"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'semua'}
              onClick={() => setFilter('semua')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                filter === 'semua'
                  ? 'bg-teal-800 text-white border-teal-800'
                  : 'bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-emerald-900 hover:border-teal-400'
              }`}
            >
              Semua ({LESSONS.length})
            </button>
            {SUBJECT_LIST.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={filter === s.id}
                onClick={() => setFilter(s.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                  filter === s.id
                    ? 'bg-teal-800 text-white border-teal-800'
                    : 'bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-emerald-900 hover:border-teal-400'
                }`}
              >
                {s.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleLessons.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            const chapterNum = String(idx + 1).padStart(2, '0');
            return (
              <SpotlightCard
                key={lesson.id}
                style={{ animationDelay: `${Math.min(idx * 45, 360)}ms` }}
                className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 hover:border-teal-400 dark:hover:border-teal-600 hover:-translate-y-1 transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson)}
                  className="w-full h-full p-5 flex flex-col justify-between gap-5 text-left cursor-pointer group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${ACCENT_ICON_BG[lesson.colorScheme]}`}
                      >
                        {ICON_MAP[lesson.iconGlyph]}
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                        {chapterNum}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug">
                        {lesson.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {lesson.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-emerald-950 text-xs">
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      {lesson.seriesLabel}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        Selesai
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform">
                        Buka
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </button>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 px-5 py-4 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
          <p>
            Saran alur: simak visual di sini terlebih dahulu, lalu lanjutkan ke{' '}
            <strong className="text-slate-900 dark:text-white">Mode Belajar</strong> di Ruang Belajar.
          </p>
        </div>
      </main>
    </div>
  );
};
