import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  Moon,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import type { Question, QuizMode, Subject } from '../types';
import { getSubjectLabel } from '../data/subjects';
import { formatTimer } from '../utils/quizLogic';
import { MiniProjectionBar, QuestionVisualRenderer } from './MathVisuals';
import { ConfettiBurst, FloatingRewardBadge } from './MotionBits';

interface QuizViewProps {
  mode: QuizMode;
  subject: Subject | 'campuran';
  studentName: string;
  questions: Question[];
  darkMode: boolean;
  onToggleDark: () => void;
  onBack: () => void;
  onFinish: (
    answers: Record<string, string>,
    flaggedIds: string[],
    elapsedSeconds: number
  ) => void;
  onCorrectSfx: () => void;
  onWrongSfx: () => void;
}

const OPTION_BADGE_COLORS: Record<'A' | 'B' | 'C' | 'D', string> = {
  A: 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300',
  B: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
  C: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300',
  D: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
};

export const QuizView: React.FC<QuizViewProps> = ({
  mode,
  subject,
  studentName,
  questions,
  darkMode,
  onToggleDark,
  onBack,
  onFinish,
  onCorrectSfx,
  onWrongSfx,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const initialDuration = Math.max(12 * 60, Math.round(questions.length * 90));
  const [secondsLeft, setSecondsLeft] = useState(initialDuration);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [celebrateKey, setCelebrateKey] = useState(0);

  const isTimed = mode === 'simulasi' || mode === 'diagnostik';
  const currentQ = questions[currentIdx];
  const selectedOption = answers[currentQ.id];
  const isBelajar = mode === 'belajar';
  const isLast = currentIdx === questions.length - 1;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (isTimed) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isTimed]);

  useEffect(() => {
    if (isTimed && secondsLeft === 0) {
      const flaggedList = Object.keys(flagged).filter((id) => flagged[id]);
      onFinish(answers, flaggedList, elapsedSeconds);
    }
  }, [isTimed, secondsLeft, answers, flagged, elapsedSeconds, onFinish]);

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (isBelajar && selectedOption) return; // Lock after answering in instant-feedback mode
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
    if (isBelajar) {
      if (optionId === currentQ.correctOptionId) {
        setCelebrateKey((k) => k + 1);
        onCorrectSfx();
      } else {
        onWrongSfx();
      }
    }
  };

  const toggleFlag = () => {
    setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const handleSubmit = () => {
    const flaggedList = Object.keys(flagged).filter((id) => flagged[id]);
    onFinish(answers, flaggedList, elapsedSeconds);
  };

  const modeTitle =
    mode === 'simulasi'
      ? 'Mode Simulasi Ujian'
      : mode === 'diagnostik'
        ? 'Cek Kemampuan Awal'
        : 'Mode Belajar Santai';

  const subjectLabel = getSubjectLabel(subject);

  const answeredCount = Object.keys(answers).length;
  const lowTime = isTimed && secondsLeft <= 120;

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512]">
      {/* Slim Exam Header */}
      <header className="sticky top-0 z-30 bg-[#f7f9f6]/95 dark:bg-[#0d1512]/95 backdrop-blur-md border-b border-slate-200 dark:border-emerald-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 bg-white dark:bg-[#14201c] hover:bg-slate-50 dark:hover:bg-[#1a2923] border border-slate-200 dark:border-emerald-900 text-slate-700 dark:text-slate-200 font-display font-bold text-xs sm:text-sm px-3.5 py-2 rounded-lg shrink-0 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Kembali
            </button>
            <div className="min-w-0 hidden sm:block">
              <div className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                {studentName}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {modeTitle} · {subjectLabel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isTimed && (
              <div
                aria-label="Sisa waktu ujian"
                className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm tabular-nums border ${
                  lowTime
                    ? 'animate-timer-urgent bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900'
                    : 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-900'
                }`}
              >
                {formatTimer(secondsLeft)}
              </div>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4" />
              Soal
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="w-9 h-9 rounded-lg bg-white dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900 text-slate-700 dark:text-slate-200 flex items-center justify-center cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {/* Live smooth quiz progress bar */}
        <div className="h-1 w-full bg-slate-200/80 dark:bg-emerald-950 overflow-hidden" aria-hidden="true">
          <div
            className={`h-full transition-all duration-300 ease-out ${
              mode === 'belajar' ? 'bg-teal-600 dark:bg-teal-400' : 'bg-amber-500 dark:bg-amber-400'
            }`}
            style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
          />
        </div>
      </header>

      {/* Main Question Card */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-5">
        <article
          key={currentQ.id}
          className="rounded-3xl bg-white dark:bg-[#14201c] shadow-sm border border-slate-200/90 dark:border-emerald-900/80 overflow-hidden animate-pop-in"
        >
          {/* Subtle top indicator */}
          <div
            className={`h-1.5 w-full ${
              mode === 'belajar' ? 'bg-teal-600' : 'bg-amber-500'
            }`}
          />

          <div className="p-5 sm:p-8 space-y-6">
            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-emerald-950">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-extrabold text-xl text-teal-800 dark:text-teal-300">
                  Soal {currentIdx + 1}
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  dari {questions.length}
                </span>
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{currentQ.topicLabel}</span>
                {currentQ.difficulty && (
                  <>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-semibold text-teal-700 dark:text-teal-300 uppercase">
                      {currentQ.difficulty === 'hots' ? 'HOTS' : currentQ.difficulty === 'sulit' ? 'Sulit' : 'Menengah'}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Two-column Split: Visual Left + Question/Options Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-6">
                <QuestionVisualRenderer visual={currentQ.visual} />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  {currentQ.promptIntro && (
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      {currentQ.promptIntro}
                    </p>
                  )}
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
                    {currentQ.questionText}
                  </h2>

                  <div className="space-y-2.5 pt-1" role="radiogroup" aria-label="Pilihan jawaban">
                    {currentQ.options.map((opt) => {
                      const isSelected = selectedOption === opt.id;
                      const isCorrect = opt.id === currentQ.correctOptionId;

                      let btnStyle =
                        'border-slate-200 dark:border-emerald-900/80 bg-white dark:bg-[#1a2923]/70 hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-[#1f322a] text-slate-800 dark:text-slate-100';

                      if (isBelajar && selectedOption) {
                        if (isCorrect) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/35 text-emerald-950 dark:text-emerald-100';
                        } else if (isSelected && !isCorrect) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-900/35 text-rose-950 dark:text-rose-100';
                        }
                      } else if (isSelected) {
                        btnStyle =
                          'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 text-teal-950 dark:text-teal-100 ring-1 ring-teal-500/40';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleSelectOption(opt.id)}
                          className={`btn-tactile relative w-full rounded-2xl border-2 px-4 py-3.5 flex items-center gap-3.5 text-left transition-colors cursor-pointer ${btnStyle} ${
                            isBelajar && selectedOption && isSelected
                              ? isCorrect
                                ? 'animate-bounce-pop'
                                : 'animate-wiggle'
                              : ''
                          }`}
                        >
                          {isBelajar && isSelected && isCorrect && (
                            <>
                              <ConfettiBurst
                                triggerKey={celebrateKey}
                                count={16}
                                className="absolute inset-0 z-20"
                              />
                              <FloatingRewardBadge
                                triggerKey={celebrateKey}
                                label="Hebat! Benar!"
                              />
                            </>
                          )}
                          <span
                            className={`w-9 h-9 rounded-full font-display font-extrabold text-sm flex items-center justify-center shrink-0 transition-transform ${OPTION_BADGE_COLORS[opt.id]}`}
                          >
                            {opt.id}
                          </span>
                          <span className="flex-1 font-semibold text-base tabular-nums">
                            {opt.text}
                          </span>
                          {opt.miniProjection && (
                            <MiniProjectionBar
                              heights={opt.miniProjection}
                              active={isSelected}
                            />
                          )}
                          {isBelajar && selectedOption && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 animate-star-pop" />
                          )}
                          {isBelajar && selectedOption && isSelected && !isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Instant Explanation in Mode Belajar */}
                {isBelajar && selectedOption && (
                  <div
                    className={`animate-slide-up-spring rounded-2xl border-2 p-4 space-y-2 ${
                      selectedOption === currentQ.correctOptionId
                        ? 'bg-emerald-50 border-emerald-300 dark:bg-emerald-900/25 dark:border-emerald-800'
                        : 'bg-amber-50 border-amber-300 dark:bg-amber-900/25 dark:border-amber-800'
                    }`}
                  >
                    <div className="font-display font-extrabold text-sm text-slate-900 dark:text-white">
                      {selectedOption === currentQ.correctOptionId
                        ? 'Benar! Hebat sekali.'
                        : `Kurang tepat. Jawaban yang benar adalah ${currentQ.correctOptionId}.`}
                    </div>
                    <ol className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-decimal list-inside">
                      {currentQ.explanationSteps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                    <p className="text-xs font-bold text-teal-700 dark:text-teal-300 pt-1">
                      Tips Bimo: {currentQ.bimoTip}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>

        {/* Bottom Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="btn-tactile px-4 py-3 rounded-xl bg-white dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 font-display font-bold text-sm flex items-center gap-1.5 shadow-sm cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            <label
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border-2 font-display font-bold text-sm cursor-pointer select-none whitespace-nowrap transition-colors ${
                flagged[currentQ.id]
                  ? 'bg-amber-100 border-amber-500 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'bg-white dark:bg-[#14201c] border-amber-300/80 dark:border-emerald-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              <input
                type="checkbox"
                checked={Boolean(flagged[currentQ.id])}
                onChange={toggleFlag}
                className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
              />
              <Flag className="w-3.5 h-3.5 text-amber-600" />
              Ragu-ragu
            </label>
          </div>

          {isLast ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-tactile px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
            >
              Selesai &amp; Lihat Hasil
              <CheckCircle2 className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
              className="btn-tactile px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      {/* Soal Navigator Modal */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Nomor Soal"
        >
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900 shadow-2xl p-6 space-y-5 animate-pop-in">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  Daftar Soal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {answeredCount} dari {questions.length} sudah dijawab
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup daftar soal"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#1a2923] text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((q, idx) => {
                const isAnswered = Boolean(answers[q.id]);
                const isFlagged = Boolean(flagged[q.id]);
                const isCurrent = idx === currentIdx;
                let tileStyle =
                  'bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#1a2923] dark:text-slate-300 dark:border-emerald-900';
                if (isFlagged) {
                  tileStyle =
                    'bg-amber-400 text-slate-900 border-amber-500';
                } else if (isAnswered) {
                  tileStyle = 'bg-teal-700 text-white border-teal-800';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setDrawerOpen(false);
                    }}
                    className={`h-12 rounded-xl border-2 font-display font-extrabold text-sm tabular-nums cursor-pointer ${tileStyle} ${
                      isCurrent ? 'ring-2 ring-offset-2 ring-teal-500 dark:ring-offset-[#14201c]' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-teal-700 inline-block" /> Dijawab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Ragu-ragu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-200 dark:bg-emerald-950 inline-block" /> Belum
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                handleSubmit();
              }}
              className="btn-tactile w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-display font-bold text-sm shadow-sm cursor-pointer"
            >
              Kumpulkan &amp; Lihat Nilai
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
