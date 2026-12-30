import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Check,
  Compass,
  FlaskConical,
  Globe,
  Moon,
  Music,
  ShieldCheck,
  Sun,
  Timer,
  VolumeX,
} from 'lucide-react';
import { BimoMascot } from './BimoMascot';
import { CountUp, InteractiveMascot, MagneticButton, ShinyText, SplitText, SpotlightCard } from './MotionBits';
import { ALL_QUESTIONS, HARD_QUESTIONS, LESSONS } from '../data/curriculum';
import { SUBJECT_LIST } from '../data/subjects';

interface LandingViewProps {
  musicOn: boolean;
  darkMode: boolean;
  onToggleMusic: () => void;
  onToggleDark: () => void;
  onStartDiagnostic: () => void;
  onEnterHub: () => void;
  onOpenParentGuide: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  musicOn,
  darkMode,
  onToggleMusic,
  onToggleDark,
  onStartDiagnostic,
  onEnterHub,
  onOpenParentGuide,
}) => {
  const now = new Date();
  const hasKnownSchedule = now < new Date(2027, 3, 5);
  const daysLeft = Math.max(0, Math.ceil((new Date(2027, 3, 5).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000));

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f6] dark:bg-[#0d1512] text-[#16221e] dark:text-[#e6efeb]">
      {/* Clean 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-30 bg-[#f7f9f6]/90 dark:bg-[#0d1512]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-emerald-950">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-emerald-900 dark:text-emerald-100 whitespace-nowrap shrink-0">
            Bintang TKA
          </span>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#alur-belajar"
              className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
            >
              Alur Belajar
            </a>
            <a
              href="#materi"
              className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
            >
              Kisi-kisi
            </a>
            <button
              type="button"
              onClick={onOpenParentGuide}
              className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Orang Tua
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicOn ? 'Matikan musik latar' : 'Nyalakan musik latar'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] hover:border-teal-400 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {musicOn ? <Music className="w-4 h-4 text-teal-600 dark:text-teal-300" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#14201c] hover:border-teal-400 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onEnterHub}
              className="btn-tactile px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Belajar
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Bento Hero with React Bits Dot Matrix & Motion */}
      <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-emerald-950/80">
        <div
          className="absolute inset-0 hero-dot-matrix opacity-75 pointer-events-none"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle drifting geometric shapes (gentle, kid-friendly classroom motion) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            className="animate-float-drift hidden sm:block absolute top-12 left-[6%] w-6 h-6 text-amber-400/45 dark:text-amber-300/30"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z" />
          </svg>
          <svg
            className="animate-float-drift-reverse hidden sm:block absolute bottom-14 left-[44%] w-5 h-5 text-teal-500/35 dark:text-teal-300/25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          <svg
            className="animate-float-drift hidden md:block absolute top-16 right-[7%] w-6 h-6 text-emerald-500/30 dark:text-emerald-300/25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <polygon points="12 4 21 20 3 20" />
          </svg>
          <span className="animate-float-drift-reverse hidden md:block absolute bottom-10 right-[12%] w-3.5 h-3.5 rounded-full border-2 border-amber-400/45 dark:border-amber-300/30" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold">
              <ShinyText>Latihan TKA + 3 Mapel Tambahan</ShinyText>
              <span className="text-slate-400 dark:text-slate-500 mx-2" aria-hidden="true">·</span>
              <span className="text-slate-600 dark:text-slate-300 whitespace-nowrap">
                Kelas 5–6 SD
              </span>
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] tracking-tight text-slate-900 dark:text-white text-balance">
              <SplitText text="Latihan TKA SD yang jernih, bertahap, dan menyenangkan." />
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Bank soal Matematika dan Bahasa Indonesia untuk persiapan TKA, ditambah IPAS, IPS, dan PPKn untuk latihan sekolah. Lebih dari 100 tantangan HOTS &amp; sulit beserta pembahasan langkah demi langkah.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton
                type="button"
                onClick={onStartDiagnostic}
                className="btn-tactile px-6 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm sm:text-base shadow-sm inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                Cek Kemampuan Gratis
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={onEnterHub}
                className="btn-tactile px-6 py-3.5 rounded-xl bg-white dark:bg-[#14201c] hover:bg-slate-50 dark:hover:bg-[#1a2924] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-emerald-900 font-display font-bold text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                Buka Ruang Belajar
                <ArrowUpRight className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              </button>
            </div>

            {/* Quiet unboxed summary metrics */}
            <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-emerald-950 max-w-lg">
              <span className="whitespace-nowrap">
                <strong className="font-mono text-slate-900 dark:text-white">
                  <CountUp to={ALL_QUESTIONS.length} />
                </strong>{' '}
                total soal ({HARD_QUESTIONS.length} HOTS/sulit)
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">
                <strong className="font-mono text-slate-900 dark:text-white">
                  <CountUp to={SUBJECT_LIST.length} />
                </strong>{' '}
                mata pelajaran
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">
                <strong className="font-mono text-slate-900 dark:text-white">
                  <CountUp to={LESSONS.length} />
                </strong>{' '}
                materi visual
              </span>
            </div>
          </div>

          {/* Right Framed Study Studio Bento Preview */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Mascot Welcome Card */}
            <SpotlightCard className="col-span-2 rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-6 flex items-center justify-between gap-4 shadow-sm">
              <div className="space-y-2 max-w-[200px]">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  Pendamping Belajar
                </p>
                <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white leading-snug">
                  Halo, Jagoan! Siap mulai hari ini?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Langkah demi langkah tanpa buru-buru.
                </p>
              </div>
              <InteractiveMascot className="shrink-0">
                <BimoMascot mood="wave" size={148} className="w-[120px] h-[120px] sm:w-[146px] sm:h-[146px]" />
              </InteractiveMascot>
            </SpotlightCard>

            {/* Countdown Tile */}
            <SpotlightCard className="rounded-3xl bg-teal-900 dark:bg-teal-950 text-white p-5 flex flex-col justify-between min-h-[152px] border border-teal-800">
              <span className="text-xs font-medium text-teal-200">Hitung mundur TKA</span>
              <div>
                <div className="font-display font-extrabold text-4xl sm:text-5xl text-amber-300 leading-none">
                  {hasKnownSchedule ? <CountUp to={daysLeft} /> : '—'}
                </div>
                <div className="text-xs text-teal-100 mt-1.5">{hasKnownSchedule ? 'hari lagi · 5–8 April 2027' : 'Lihat jadwal resmi terkini'}</div>
              </div>
            </SpotlightCard>

            {/* Mini Interactive Chalk Preview Tile */}
            <SpotlightCard className="rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/90 dark:border-emerald-900/80 p-5 flex flex-col justify-between min-h-[152px] shadow-sm">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Contoh Soal
              </span>
              <div className="space-y-1">
                <div className="font-mono font-bold text-sm sm:text-base text-slate-900 dark:text-white tabular-nums">
                  80 − 42 : 7 × 2
                </div>
                <button
                  type="button"
                  onClick={onEnterHub}
                  className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Coba pecahkan
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Clean 3-Step Learning Flow */}
      <section id="alur-belajar" className="max-w-6xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-16 space-y-10">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight text-balance">
            Tiga langkah agar anak percaya diri saat ujian
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Dirancang agar anak tidak sekadar menebak jawaban, melainkan benar-benar paham alasannya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              num: '01',
              icon: <Compass className="w-5 h-5 text-teal-700 dark:text-teal-400" />,
              title: 'Pahami Konsep Visual',
              desc: 'Jelajahi tangga satuan panjang, bangun datar, hingga proyeksi kubus 3D langsung di layar interaktif.',
            },
            {
              num: '02',
              icon: <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
              title: 'Berlatih di Mode Belajar',
              desc: 'Kerjakan soal santai tanpa tekanan waktu dengan pembahasan langkah demi langkah di setiap nomor.',
            },
            {
              num: '03',
              icon: <Timer className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
              title: 'Uji Diri di Mode Simulasi',
              desc: 'Latihan manajemen waktu 12 menit lengkap dengan penanda Ragu-ragu dan peta penguasaan materi.',
            },
          ].map((step, idx) => (
            <SpotlightCard
              key={step.num}
              className="animate-card-rise rounded-2xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 p-6 space-y-4 hover:-translate-y-1 transition-transform duration-200"
              style={{ animationDelay: `${100 + idx * 75}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#1d2d27] flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {step.num}
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Curriculum Overview — 5 Subjects Grid */}
      <section id="materi" className="max-w-6xl mx-auto w-full px-5 sm:px-8 pb-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              Lima mata pelajaran siap diuji
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pilih fokus per mata pelajaran atau tantang dirimu dengan paket campuran HOTS lintas mapel.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartDiagnostic}
            className="btn-tactile self-start sm:self-auto px-5 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            Tes Campuran 5 Mapel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {SUBJECT_LIST.map((subj, idx) => {
            const Icon =
              subj.id === 'matematika'
                ? Calculator
                : subj.id === 'bahasa'
                  ? BookOpen
                  : subj.id === 'ipa'
                    ? FlaskConical
                    : subj.id === 'ips'
                      ? Globe
                      : ShieldCheck;
            return (
              <SpotlightCard
                key={subj.id}
                className="animate-card-rise rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200/80 dark:border-emerald-900/70 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform duration-200"
                style={{ animationDelay: `${80 + idx * 60}ms` }}
              >
                <div className="space-y-3.5">
                  <div className={`inline-flex items-center gap-2 text-xs font-bold ${subj.badgeTextClass}`}>
                    <Icon className="w-4 h-4" />
                    {subj.label}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white leading-snug">
                    {subj.tagline}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {subj.topics.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={onEnterHub}
                  className="btn-tactile self-start text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Buka Latihan {subj.shortLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <footer className="mt-auto py-8 px-5 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-emerald-950">
        Bintang TKA · Studio Belajar 5 Mata Pelajaran SD · {ALL_QUESTIONS.length} Soal · Progres tersimpan lokal di perangkat ini<br />Proyek belajar independen, bukan aplikasi atau soal resmi TKA.
      </footer>
    </div>
  );
};
