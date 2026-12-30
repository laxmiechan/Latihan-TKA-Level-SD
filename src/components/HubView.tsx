import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  Compass,
  FileText,
  Moon,
  Music,
  Puzzle,
  Star,
  Sun,
  Timer,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { QuizMode, Subject, UserProgress } from '../types';
import { ALL_QUESTIONS, HARD_QUESTIONS, LESSONS, QUICK_TIPS, SUBJECT_QUESTION_COUNTS } from '../data/curriculum';
import { SUBJECT_LIST, SUBJECT_MAP } from '../data/subjects';
import { BimoMascot } from './BimoMascot';
import { CountUp, InteractiveMascot, SpotlightCard } from './MotionBits';

interface HubViewProps {
  progress: UserProgress;
  subject: Subject;
  sfxOn: boolean;
  musicOn: boolean;
  darkMode: boolean;
  onChangeSubject: (s: Subject) => void;
  onUpdateName: (name: string) => void;
  onBackHome: () => void;
  onOpenLessons: () => void;
  onOpenTips: () => void;
  onOpenRiddles: () => void;
  onStartQuiz: (mode: QuizMode, subject: Subject | 'campuran', count?: number) => void;
  onOpenInfoModal: (kind: 'cara_belajar' | 'pendamping' | 'kisi_kisi') => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onToggleDark: () => void;
}

export const HubView: React.FC<HubViewProps> = ({
  progress,
  subject,
  sfxOn,
  musicOn,
  darkMode,
  onChangeSubject,
  onUpdateName,
  onBackHome,
  onOpenLessons,
  onOpenTips,
  onOpenRiddles,
  onStartQuiz,
  onOpenInfoModal,
  onToggleSfx,
  onToggleMusic,
  onToggleDark,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.studentName);
  const [selectedCount, setSelectedCount] = useState<number>(10);

  const activeMeta = SUBJECT_MAP[subject];
  const activeTotalBank = SUBJECT_QUESTION_COUNTS[subject];
  const subjectLessons = LESSONS.filter((l) => l.subject === subject);
  const completedCount = subjectLessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const lessonPct =
    subjectLessons.length > 0 ? Math.round((completedCount / subjectLessons.length) * 100) : 0;
  const effectiveQuizCount = selectedCount >= 999 ? activeTotalBank : Math.min(selectedCount, activeTotalBank);
  const simMinutes = Math.max(12, Math.round(effectiveQuizCount * 1.5));

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length > 0) {
      onUpdateName(cleaned);
    }
    setEditingName(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512]">
      {/* Calm Studio Header (replaces bright orange banner clone) */}
      <header className="sticky top-0 z-30 bg-[#f7f9f6]/92 dark:bg-[#0d1512]/92 backdrop-blur-md border-b border-slate-200/80 dark:border-emerald-950">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Beranda"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Beranda
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              /
            </span>
            <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
              Ruang Belajar
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            >
              <Music className={`w-4 h-4 ${musicOn ? 'text-teal-600 dark:text-teal-300' : 'opacity-60'}`} />
            </button>
            <button
              type="button"
              onClick={onToggleSfx}
              aria-label={sfxOn ? 'Matikan efek suara' : 'Nyalakan efek suara'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            >
              {sfxOn ? <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-300" /> : <VolumeX className="w-4 h-4 opacity-60" />}
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Mode terang' : 'Mode gelap'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* Top Greeting & Subject Switcher Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex flex-wrap items-center gap-2">
                <label htmlFor="student-name-input" className="sr-only">
                  Nama siswa
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={nameInput}
                  maxLength={24}
                  onChange={(e) => setNameInput(e.target.value)}
                  autoFocus
                  className="px-3.5 py-2 rounded-xl border border-teal-500 bg-white dark:bg-[#14201c] text-slate-900 dark:text-white font-semibold text-sm focus:outline-none"
                  placeholder="Ketik nama panggilan"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-700 text-white font-semibold text-xs cursor-pointer"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.studentName);
                    setEditingName(false);
                  }}
                  className="px-2.5 py-2 text-slate-500 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              </form>
            ) : (
              <div className="flex items-baseline gap-3">
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
                  Halo, {progress.studentName}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(progress.studentName);
                    setEditingName(true);
                  }}
                  className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  Ganti nama
                </button>
              </div>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {ALL_QUESTIONS.length} soal tersedia ({HARD_QUESTIONS.length} soal sulit &amp; HOTS) di 5 mata pelajaran.
            </p>
          </div>

          <div
            className="flex flex-nowrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900/70 self-start max-w-full overflow-x-auto"
            role="tablist"
            aria-label="Pilih mata pelajaran"
          >
            {SUBJECT_LIST.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={subject === item.id}
                onClick={() => onChangeSubject(item.id)}
                className={`px-2.5 sm:px-3.5 py-2 rounded-lg font-display font-bold text-[11px] sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  subject === item.id
                    ? item.tabActiveClass
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 8-col Action Bento */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Hero Feature Tile: Bimo Menjelaskan */}
            <SpotlightCard className="sm:col-span-2 rounded-3xl bg-teal-900 dark:bg-teal-950 text-white border border-teal-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-4 max-w-md">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-teal-200">
                    Langkah 01 · Konsep Visual
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                    Bimo Menjelaskan
                  </h2>
                  <p className="text-sm text-teal-100 leading-relaxed">
                    {LESSONS.length} materi interaktif langkah demi langkah dengan latihan mini di akhir setiap topik.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-teal-200 tabular-nums">
                    <span>Progres {activeMeta.shortLabel}</span>
                    <span>
                      {completedCount}/{subjectLessons.length} ({lessonPct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-teal-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-300 rounded-full transition-all duration-300"
                      style={{ width: `${Math.max(4, lessonPct)}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenLessons}
                  className="btn-tactile px-5 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-display font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  Buka Daftar Materi
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <InteractiveMascot className="hidden sm:flex shrink-0">
                <BimoMascot mood="happy" size={168} />
              </InteractiveMascot>
            </SpotlightCard>

            {/* Session Question Count Bar */}
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 px-5 py-3.5">
              <div className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                Jumlah soal {activeMeta.shortLabel} ({activeTotalBank} soal tersedia):
              </div>
              <div className="flex items-center gap-1.5">
                {[
                  { label: '10', val: 10 },
                  { label: '20', val: 20 },
                  { label: 'Semua', val: 999 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedCount(opt.val)}
                    className={`px-3 py-1.5 rounded-lg font-mono font-bold text-xs cursor-pointer transition-colors border ${
                      selectedCount === opt.val
                        ? 'bg-teal-800 text-white border-teal-800'
                        : 'bg-slate-50 dark:bg-[#1a2923] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-emerald-900 hover:border-teal-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Practice Mode Card: Belajar */}
            <SpotlightCard className="animate-card-rise rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform duration-200" style={{ animationDelay: '70ms' }}>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                    Mode Belajar
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {effectiveQuizCount} soal {activeMeta.shortLabel} santai tanpa batas waktu dengan pembahasan langsung.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz('belajar', subject, effectiveQuizCount)}
                className="btn-tactile w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Mulai Belajar ({effectiveQuizCount} Soal)
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>

            {/* Simulation Mode Card: Simulasi */}
            <SpotlightCard className="animate-card-rise rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform duration-200" style={{ animationDelay: '130ms' }}>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                  <Timer className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                    Mode Simulasi
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {effectiveQuizCount} soal · {simMinutes} menit lengkap dengan penanda Ragu-ragu dan peta skor.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz('simulasi', subject, effectiveQuizCount)}
                className="btn-tactile w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Mulai Simulasi ({effectiveQuizCount} Soal)
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>

            {/* Full 100+ HOTS Marathon Card */}
            <div className="sm:col-span-2 rounded-2xl bg-[#102b26] dark:bg-[#122621] border border-teal-800/80 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-amber-300">
                  Tantangan Lintas Mapel · {HARD_QUESTIONS.length} Soal Sulit &amp; HOTS
                </div>
                <div className="font-display font-bold text-base sm:text-lg">
                  Uji Maraton Campuran 5 Mata Pelajaran
                </div>
                <p className="text-xs text-teal-100/80">
                  Campuran seimbang Matematika, B. Indonesia, IPAS, IPS, dan PPKn.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartQuiz('simulasi', 'campuran', 25)}
                  className="btn-tactile px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-display font-bold text-xs cursor-pointer whitespace-nowrap"
                >
                  25 Soal
                </button>
                <button
                  type="button"
                  onClick={() => onStartQuiz('simulasi', 'campuran', HARD_QUESTIONS.length)}
                  className="btn-tactile px-4 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-display font-bold text-xs cursor-pointer whitespace-nowrap"
                >
                  Semua {HARD_QUESTIONS.length} Soal
                </button>
              </div>
            </div>

            {/* Secondary Cards: Trik Jitu & Teka-teki */}
            <button
              type="button"
              onClick={onOpenTips}
              className="spotlight-card btn-tactile rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 hover:border-teal-400 p-5 flex items-center gap-4 text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                  Trik Jitu Bimo
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {QUICK_TIPS.length} rumus cepat lintas 5 mapel
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenRiddles}
              className="spotlight-card btn-tactile rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 hover:border-rose-400 p-5 flex items-center gap-4 text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
                <Puzzle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                  Teka-teki Bimo
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {progress.completedRiddles.length}/6 teka-teki terpecahkan
                </div>
              </div>
            </button>

            {/* Bottom quiet utility links */}
            <div className="sm:col-span-2 grid grid-cols-3 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenInfoModal('cara_belajar')}
                className="btn-tactile rounded-xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 py-3 px-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span className="truncate">Cara Belajar</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoModal('pendamping')}
                className="btn-tactile rounded-xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 py-3 px-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span className="truncate">Pendamping</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoModal('kisi_kisi')}
                className="btn-tactile rounded-xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 py-3 px-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span className="truncate">Kisi-kisi</span>
              </button>
            </div>
          </div>

          {/* Right 4-col Mastery Rail */}
          <aside className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                Peta Penguasaan
              </h2>
              <span className="inline-flex items-center gap-1 font-mono font-bold text-sm text-amber-600 dark:text-amber-400 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <CountUp to={progress.earnedStars} />
              </span>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-emerald-950">
              {subjectLessons.map((lesson) => {
                const done = progress.completedLessons.includes(lesson.id);
                return (
                  <li key={lesson.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 dark:border-emerald-800 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-semibold leading-snug ${
                          done
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {lesson.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {lesson.seriesLabel}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-emerald-950 text-center">
              <div>
                <div className="font-mono font-bold text-lg text-slate-900 dark:text-white tabular-nums">
                  {activeTotalBank}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Bank Soal</div>
              </div>
              <div>
                <div className="font-mono font-bold text-lg text-slate-900 dark:text-white tabular-nums">
                  {ALL_QUESTIONS.length}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Total</div>
              </div>
              <div>
                <div className="font-mono font-bold text-lg text-slate-900 dark:text-white tabular-nums">
                  {simMinutes}&apos;
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Durasi</div>
              </div>
            </div>

            {progress.history.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-emerald-950 space-y-2">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Riwayat Terakhir
                </div>
                <div className="space-y-1.5">
                  {progress.history.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100/70 dark:border-emerald-950/60 last:border-0"
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-300 capitalize">
                        {item.mode} · {item.subject}
                      </span>
                      <span className="font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                        {item.correctCount}/{item.totalQuestions}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
};
