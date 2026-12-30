import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Star,
  XCircle,
} from 'lucide-react';
import { RIDDLES } from '../data/curriculum';
import { BimoMascot } from './BimoMascot';
import { ConfettiBurst, FloatingRewardBadge, InteractiveMascot } from './MotionBits';

interface RiddlesViewProps {
  completedRiddles: string[];
  onBackHub: () => void;
  onSolveRiddle: (riddleId: string, reward: number) => void;
  onCorrectSfx: () => void;
  onWrongSfx: () => void;
}

export const RiddlesView: React.FC<RiddlesViewProps> = ({
  completedRiddles,
  onBackHub,
  onSolveRiddle,
  onCorrectSfx,
  onWrongSfx,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showClue, setShowClue] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [solveKey, setSolveKey] = useState(0);

  const riddle = RIDDLES[activeIdx];
  const isCorrect = selected === riddle.correctId;
  const alreadySolved = completedRiddles.includes(riddle.id);

  const handleChoose = (id: string) => {
    setSelected(id);
    if (id === riddle.correctId) {
      setSolveKey((k) => k + 1);
      onCorrectSfx();
      if (!alreadySolved) {
        onSolveRiddle(riddle.id, riddle.starsReward);
      }
    } else {
      onWrongSfx();
    }
  };

  const goTo = (nextIdx: number) => {
    setActiveIdx(nextIdx);
    setShowClue(false);
    setSelected(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512]">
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

          <div className="font-mono font-bold text-sm text-amber-600 dark:text-amber-400 flex items-center gap-1.5 tabular-nums">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            {completedRiddles.length}/{RIDDLES.length} terpecahkan
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-8 pb-12 space-y-6">
        {/* Level selector */}
        <div className="flex flex-wrap gap-2">
          {RIDDLES.map((r, i) => {
            const solved = completedRiddles.includes(r.id);
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => goTo(i)}
                className={`px-4 py-2 rounded-lg font-display font-bold text-xs sm:text-sm cursor-pointer transition-colors border ${
                  i === activeIdx
                    ? 'bg-teal-800 text-white border-teal-800'
                    : solved
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-[#14201c] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900 hover:border-teal-400'
                }`}
              >
                #{r.level} {solved ? '✓' : ''}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div key={riddle.id} className="lg:col-span-8 animate-pop-in rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 text-slate-900 dark:text-slate-100 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
                Level {riddle.level} · {riddle.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                +{riddle.starsReward} bintang
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              {riddle.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200 bg-teal-50/60 dark:bg-[#1a2923] rounded-2xl p-5 border border-teal-100 dark:border-emerald-900">
              {riddle.story}
            </p>

            {/* Clue toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowClue((c) => !c)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                {showClue ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk Detektif?'}
              </button>
              {showClue && (
                <p className="animate-slide-up-spring mt-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-4 py-2.5 text-sm font-medium text-amber-900 dark:text-amber-200">
                  {riddle.clue}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {riddle.options.map((opt) => {
                const picked = selected === opt.id;
                const right = opt.id === riddle.correctId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChoose(opt.id)}
                    className={`btn-tactile relative rounded-2xl border-2 px-4 py-3.5 flex items-center gap-3 text-left font-bold cursor-pointer ${
                      picked && right
                        ? 'animate-bounce-pop bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                        : picked && !right
                          ? 'animate-wiggle bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                          : 'bg-[#f7f9f6] dark:bg-[#1a2923] border-slate-200 dark:border-emerald-900 hover:border-teal-500'
                    }`}
                  >
                    {picked && right && (
                      <>
                        <ConfettiBurst triggerKey={solveKey} count={18} className="absolute inset-0 z-20" />
                        <FloatingRewardBadge triggerKey={solveKey} label="Kasus Terpecahkan!" />
                      </>
                    )}
                    <span className="w-8 h-8 rounded-full bg-white dark:bg-[#0d1512] border border-slate-300 dark:border-emerald-800 font-display text-sm flex items-center justify-center shrink-0">
                      {opt.id}
                    </span>
                    <span className="flex-1 text-sm sm:text-base">{opt.text}</span>
                    {picked && right && <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-star-pop" />}
                    {picked && !right && <XCircle className="w-5 h-5 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            {selected && (
              <div
                className={`animate-slide-up-spring rounded-2xl p-4 text-sm font-semibold ${
                  isCorrect
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                    : 'bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200'
                }`}
              >
                {isCorrect ? `Tepat sekali! ${riddle.explanation}` : 'Hampir benar! Coba cek petunjuk detektif dan pilih lagi.'}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => goTo(activeIdx - 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#1a2923] text-slate-700 dark:text-slate-200 disabled:opacity-40 font-bold text-sm cursor-pointer"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() =>
                  activeIdx < RIDDLES.length - 1 ? goTo(activeIdx + 1) : onBackHub()
                }
                className="btn-tactile px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                {activeIdx < RIDDLES.length - 1 ? 'Teka-teki Berikutnya' : 'Selesai'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center space-y-4 pt-4">
            <div className="rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 text-slate-800 dark:text-slate-100 px-5 py-3.5 font-display font-bold text-sm shadow-sm max-w-xs">
              {isCorrect
                ? 'Kasus terpecahkan! Hebat, Detektif!'
                : 'Ayo baca baik-baik petunjuk di cerita. Kamu pasti ketemu!'}
            </div>
            <InteractiveMascot>
              <BimoMascot
                mood={isCorrect ? 'celebrate' : 'thinking'}
                hat="detective"
                size={220}
                className="drop-shadow-xl"
              />
            </InteractiveMascot>
          </div>
        </div>
      </main>
    </div>
  );
};
