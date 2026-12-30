import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Star, XCircle } from 'lucide-react';
import type { Lesson, UnitName } from '../types';
import { BimoMascot } from './BimoMascot';
import { ConfettiBurst, FloatingRewardBadge, InteractiveMascot } from './MotionBits';
import {
  ChalkboardVisual,
  IsometricCubesVisual,
  PassageCardVisual,
  QuadShapeSvg,
  TallyTableVisual,
  UnitStairsVisual,
} from './MathVisuals';

interface LessonViewerProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: (lessonId: string, bonusStar: boolean) => void;
  onCorrectSfx: () => void;
  onWrongSfx: () => void;
}

const ACCENT_BG: Record<Lesson['colorScheme'], string> = {
  amber: 'bg-amber-500',
  sky: 'bg-teal-600',
  teal: 'bg-teal-700',
  violet: 'bg-indigo-600',
  emerald: 'bg-emerald-700',
  rose: 'bg-rose-600',
  indigo: 'bg-slate-700',
};

const DEMO_CUBE_GRID = [
  [3, 1, 0],
  [0, 1, 2],
];

export const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  onBack,
  onComplete,
  onCorrectSfx,
  onWrongSfx,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [opsReveal, setOpsReveal] = useState(0);
  const [stairUnits, setStairUnits] = useState<{ from: UnitName; to: UnitName }>({
    from: 'km',
    to: 'm',
  });
  const [activeShape, setActiveShape] = useState<
    'persegi' | 'persegi_panjang' | 'jajar_genjang' | 'trapesium' | 'belah_ketupat'
  >('persegi');
  const [cubeView, setCubeView] = useState<'front' | 'top' | 'right'>('front');
  const [tallyRows, setTallyRows] = useState([
    { label: 'Mangga', count: 7, color: '#f59e0b' },
    { label: 'Jeruk', count: 5, color: '#fb923c' },
    { label: 'Apel', count: 12, color: '#ef4444' },
  ]);
  const [miniChoice, setMiniChoice] = useState<string | null>(null);
  const [miniCelebrateKey, setMiniCelebrateKey] = useState(0);

  const step = lesson.steps[stepIdx];
  const progressPct = Math.round(((stepIdx + 1) / lesson.steps.length) * 100);

  // Sync cube view nicely when stepping through cube lesson
  const effectiveCubeView =
    step.interactiveMode === 'cube_front'
      ? 'front'
      : step.interactiveMode === 'cube_top'
        ? 'top'
        : step.interactiveMode === 'cube_right'
          ? 'right'
          : cubeView;

  const isLastStep = stepIdx === lesson.steps.length - 1;
  const miniQuizSolvedCorrect =
    step.miniQuiz && miniChoice === step.miniQuiz.correctId;

  const opsLines = [
    { expr: '80 − 42 : 7 × 2 + 9', note: 'Soal awal. Cari bagi (:) dan kali (×) dulu!' },
    { expr: '80 − 6 × 2 + 9', note: 'Langkah 1: 42 : 7 = 6' },
    { expr: '80 − 12 + 9', note: 'Langkah 2: 6 × 2 = 12' },
    { expr: '68 + 9 = 77', note: 'Langkah 3: 80 − 12 = 68, lalu tambah 9 = 77!' },
  ];

  const handleNext = () => {
    if (isLastStep) {
      onComplete(lesson.id, Boolean(miniQuizSolvedCorrect));
      return;
    }
    setMiniChoice(null);
    setStepIdx((i) => Math.min(lesson.steps.length - 1, i + 1));
  };

  const handlePrev = () => {
    if (stepIdx === 0) {
      onBack();
      return;
    }
    setMiniChoice(null);
    setStepIdx((i) => Math.max(0, i - 1));
  };

  const renderHeadline = () => {
    if (!step.accentWord || !step.headline.includes(step.accentWord)) {
      return step.headline;
    }
    const [before, after] = step.headline.split(step.accentWord);
    return (
      <>
        {before}
        <span className="text-violet-600 dark:text-violet-400">{step.accentWord}</span>
        {after}
      </>
    );
  };

  const renderStage = () => {
    switch (step.interactiveMode) {
      case 'ops_intro':
        return (
          <ChalkboardVisual
            title="Urutan Operasi Campuran"
            subtitle="Hati-hati jebakan urutan!"
            expression="10 + 4 × 3 = ?"
            teacherNote="Kalau dihitung dari kiri jadi 42 (salah!). Yang benar: 4 × 3 = 12, lalu 10 + 12 = 22."
          />
        );
      case 'ops_order':
        return (
          <div className="space-y-3">
            {[
              {
                rank: '1',
                title: 'Tanda Kurung',
                sym: '(  )',
                desc: 'Kerjakan isi tanda kurung paling awal!',
                color: 'bg-amber-100 border-amber-400 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200',
              },
              {
                rank: '2',
                title: 'Kali & Bagi',
                sym: '×  :',
                desc: 'Sama kuat! Kerjakan berurutan dari kiri ke kanan.',
                color: 'bg-sky-100 border-sky-400 text-sky-900 dark:bg-sky-900/30 dark:text-sky-200',
              },
              {
                rank: '3',
                title: 'Tambah & Kurang',
                sym: '+  −',
                desc: 'Terakhir, kerjakan berurutan dari kiri ke kanan.',
                color: 'bg-emerald-100 border-emerald-400 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200',
              },
            ].map((item, idx) => (
              <div
                key={item.rank}
                className={`rounded-2xl border-2 p-4 flex items-center gap-4 transition-transform ${item.color} ${
                  step.highlightOps === idx ? 'scale-[1.02] shadow-md' : 'opacity-90'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/80 dark:bg-slate-900 font-display font-extrabold text-xl flex items-center justify-center shrink-0 tabular-nums">
                  {item.sym}
                </div>
                <div>
                  <div className="font-display font-extrabold text-base sm:text-lg">
                    Prioritas {item.rank}: {item.title}
                  </div>
                  <div className="text-xs sm:text-sm font-medium opacity-90">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'ops_practice':
        return (
          <div className="space-y-4">
            <ChalkboardVisual
              title="Simulasi Papan Tulis"
              expression={opsLines[opsReveal].expr}
              highlightLine={opsLines[opsReveal].note}
              teacherNote="Klik tombol di bawah untuk membuka langkah berikutnya satu per satu."
            />
            <div className="flex flex-wrap items-center justify-center gap-2">
              {opsLines.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setOpsReveal(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors cursor-pointer ${
                    opsReveal === idx
                      ? 'bg-amber-500 text-white border-amber-700'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Langkah {idx + 1}
                </button>
              ))}
            </div>
          </div>
        );
      case 'stairs_explore':
      case 'stairs_example':
        return (
          <UnitStairsVisual
            fromValue={step.interactiveMode === 'stairs_example' ? 2 : 3.5}
            fromUnit={step.interactiveMode === 'stairs_example' ? 'km' : stairUnits.from}
            toUnit={step.interactiveMode === 'stairs_example' ? 'm' : stairUnits.to}
            interactive={true}
            onSelectUnits={(from, to) => setStairUnits({ from, to })}
          />
        );
      case 'shape_explore':
      case 'shape_compare': {
        const shapeList = [
          { id: 'persegi' as const, name: 'Persegi', note: '4 sisi sama, 4 sudut 90°' },
          { id: 'persegi_panjang' as const, name: 'Persegi Panjang', note: '2 pasang sisi sejajar, 4 sudut 90°' },
          { id: 'jajar_genjang' as const, name: 'Jajar Genjang', note: '2 pasang sisi sejajar, miring' },
          { id: 'trapesium' as const, name: 'Trapesium', note: 'Tepat sepasang sisi sejajar' },
          { id: 'belah_ketupat' as const, name: 'Belah Ketupat', note: '4 sisi sama, diagonal tegak lurus' },
        ];
        const current = shapeList.find((s) => s.id === activeShape) ?? shapeList[0];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {shapeList.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveShape(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-colors cursor-pointer ${
                    activeShape === s.id
                      ? 'bg-teal-600 text-white border-teal-800'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border-2 border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-slate-800/80 p-6 flex flex-col items-center gap-3">
              <QuadShapeSvg shapeId={activeShape} size={200} />
              <div className="font-display font-extrabold text-xl text-teal-900 dark:text-teal-200">
                {current.name}
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 text-center">
                {current.note}
              </p>
            </div>
          </div>
        );
      }
      case 'cube_explore':
      case 'cube_front':
      case 'cube_top':
      case 'cube_right':
        return (
          <IsometricCubesVisual
            grid={DEMO_CUBE_GRID}
            activeView={effectiveCubeView}
            showProjection={true}
            onChangeView={(v) => setCubeView(v)}
          />
        );
      case 'tally_explore':
      case 'tally_read':
        return (
          <TallyTableVisual
            title="Coba Hitung Buah Favorit"
            rows={tallyRows}
            interactive={true}
            onAdjust={(idx, delta) => {
              setTallyRows((prev) =>
                prev.map((row, i) =>
                  i === idx ? { ...row, count: Math.max(0, Math.min(20, row.count + delta)) } : row
                )
              );
            }}
          />
        );
      case 'passage_explore':
      case 'passage_main_idea':
        return (
          <PassageCardVisual
            title={lesson.id === 'ide-pokok' ? 'Manfaat Pohon di Sekolah' : 'Kata Baku & Kalimat Efektif'}
            category={lesson.id === 'ide-pokok' ? 'Contoh Paragraf' : 'Catatan Bahasa'}
            paragraphs={
              lesson.id === 'ide-pokok'
                ? [
                    'Pohon di halaman sekolah memberi banyak manfaat bagi siswa. Daunnya menghasilkan oksigen dan membuat udara terasa sejuk saat istirahat. Akar pohon juga membantu menyerap air hujan agar halaman tidak banjir.',
                  ]
                : [
                    'Pilihlah kata baku sesuai KBBI: "apotek", "aktif", "nasihat", dan "praktik". Hindari kata ganda bermakna sama seperti "agar supaya" atau "sangat pintar sekali".',
                  ]
            }
            highlightSentence={
              step.interactiveMode === 'passage_main_idea'
                ? lesson.id === 'ide-pokok'
                  ? 'Pohon di halaman sekolah memberi banyak manfaat bagi siswa.'
                  : '"apotek", "aktif", "nasihat"'
                : undefined
            }
          />
        );
      case 'mini_quiz': {
        if (!step.miniQuiz) return null;
        const quiz = step.miniQuiz;
        const isCorrect = miniChoice === quiz.correctId;
        return (
          <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/40 px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              Giliranmu · Bonus 1 Bintang
            </div>
            <p className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
              {quiz.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quiz.options.map((opt) => {
                const picked = miniChoice === opt.id;
                const showRight = picked && opt.id === quiz.correctId;
                const showWrong = picked && opt.id !== quiz.correctId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setMiniChoice(opt.id);
                      if (opt.id === quiz.correctId) {
                        setMiniCelebrateKey((k) => k + 1);
                        onCorrectSfx();
                      } else {
                        onWrongSfx();
                      }
                    }}
                    className={`btn-tactile relative rounded-2xl border-2 px-4 py-3.5 flex items-center gap-3 text-left font-semibold cursor-pointer ${
                      showRight
                        ? 'animate-bounce-pop bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                        : showWrong
                          ? 'animate-wiggle bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-400'
                    }`}
                  >
                    {showRight && (
                      <>
                        <ConfettiBurst triggerKey={miniCelebrateKey} count={18} className="absolute inset-0 z-20" />
                        <FloatingRewardBadge triggerKey={miniCelebrateKey} label="+1 Bintang Bonus!" />
                      </>
                    )}
                    <span className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {opt.id}
                    </span>
                    <span className="flex-1 text-sm sm:text-base">{opt.text}</span>
                    {showRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 animate-star-pop" />}
                    {showWrong && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {miniChoice && (
              <div
                className={`animate-slide-up-spring rounded-xl px-4 py-3 text-sm font-semibold ${
                  isCorrect
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                    : 'bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200'
                }`}
              >
                {isCorrect ? quiz.feedbackCorrect : quiz.feedbackWrong}
              </div>
            )}
          </div>
        );
      }
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512]">
      {/* Compact Header */}
      <header className="bg-white/95 dark:bg-[#111b17]/95 backdrop-blur-md border-b border-slate-200 dark:border-emerald-950 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#1a2923] hover:bg-slate-200 dark:hover:bg-[#22352e] text-slate-700 dark:text-slate-200 font-display font-bold text-xs sm:text-sm shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Materi
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {lesson.title}
              </h1>
              <p className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                Langkah {stepIdx + 1} dari {lesson.steps.length}
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums whitespace-nowrap shrink-0">
            {progressPct}%
          </span>
        </div>
        {/* Full-width thin progress bar */}
        <div className="h-1 w-full bg-slate-200 dark:bg-emerald-950 overflow-hidden">
          <div
            className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Two-Zone Sandbox Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Interactive Canvas Stage */}
        <section key={stepIdx} className="lg:col-span-8 dot-grid-bg rounded-3xl border border-slate-200/90 dark:border-emerald-900/80 shadow-sm p-5 sm:p-7 space-y-5 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-block text-white font-display font-bold text-xs sm:text-sm px-3.5 py-1 rounded-lg ${ACCENT_BG[lesson.colorScheme]}`}
            >
              {lesson.title}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {lesson.seriesLabel}
            </span>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/70 px-5 py-4 text-center">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight text-balance">
              {renderHeadline()}
            </h2>
          </div>

          <div>{renderStage()}</div>
        </section>

        {/* Right Mascot Speech Bubble & Step Controls */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 shadow-sm p-5 flex flex-col justify-between gap-4">
            <div className="rounded-2xl bg-[#f3f7f5] dark:bg-[#1a2923] border border-slate-200/70 dark:border-emerald-900/60 p-4">
              <div className="text-xs font-bold text-teal-700 dark:text-teal-400 mb-1">
                Penjelasan Bimo
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {step.bimoText}
              </p>
            </div>

            <InteractiveMascot className="flex justify-center pt-1 mx-auto">
              <BimoMascot mood={step.bimoMood} size={170} />
            </InteractiveMascot>
          </div>

          {/* Kembali / Lanjut buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="btn-tactile px-4 py-3 rounded-xl bg-white dark:bg-[#14201c] hover:bg-slate-50 dark:hover:bg-[#1a2923] border border-slate-200 dark:border-emerald-900 text-slate-700 dark:text-slate-200 font-display font-bold text-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Kembali
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="btn-tactile flex-1 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
            >
              {isLastStep ? 'Selesai & Ambil Bintang' : 'Lanjut'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};
