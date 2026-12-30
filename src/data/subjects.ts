import type { Subject } from '../types';

export interface SubjectMeta {
  id: Subject;
  label: string;
  shortLabel: string;
  tagline: string;
  topics: string[];
  tabActiveClass: string;
  badgeTextClass: string;
  softBgClass: string;
  accent: 'teal' | 'rose' | 'emerald' | 'amber' | 'indigo';
}

export const SUBJECT_LIST: SubjectMeta[] = [
  {
    id: 'matematika',
    label: 'Matematika SD',
    shortLabel: 'Matematika',
    tagline: 'Bilangan, Aljabar, Geometri & Data',
    topics: [
      'Operasi campuran, bilangan bulat & KuKaBaTaKu',
      'FPB, KPK, pecahan, desimal, persen & rasio',
      'Kecepatan, jarak, waktu & konversi satuan',
      'Bangun datar, volume ruang, proyeksi kubus & rata-rata',
    ],
    tabActiveClass: 'bg-white dark:bg-[#1d2f28] text-teal-800 dark:text-teal-300 shadow-sm',
    badgeTextClass: 'text-teal-700 dark:text-teal-300',
    softBgClass: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300',
    accent: 'teal',
  },
  {
    id: 'bahasa',
    label: 'Bahasa Indonesia SD',
    shortLabel: 'B. Indonesia',
    tagline: 'Literasi, Penalaran & Kaidah Bahasa',
    topics: [
      'Ide pokok deduktif, induktif & campuran',
      'Inferensi bacaan, perbandingan teks & fakta-opini',
      'Majas, ungkapan, peribahasa & watak tokoh',
      'Kalimat efektif, kalimat sumbang & ejaan KBBI',
    ],
    tabActiveClass: 'bg-white dark:bg-[#1d2f28] text-rose-700 dark:text-rose-300 shadow-sm',
    badgeTextClass: 'text-rose-700 dark:text-rose-300',
    softBgClass: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
    accent: 'rose',
  },
  {
    id: 'ipa',
    label: 'IPAS / Sains SD',
    shortLabel: 'IPAS',
    tagline: 'Makhluk Hidup, Energi & Alam Semesta',
    topics: [
      'Rantai makanan, ekosistem & adaptasi makhluk hidup',
      'Sistem pernapasan, pencernaan & peredaran darah',
      'Rangkaian listrik, gaya, energi & pesawat sederhana',
      'Sifat cahaya/bunyi, siklus air & tata surya',
    ],
    tabActiveClass: 'bg-white dark:bg-[#1d2f28] text-emerald-700 dark:text-emerald-300 shadow-sm',
    badgeTextClass: 'text-emerald-700 dark:text-emerald-300',
    softBgClass: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
    accent: 'emerald',
  },
  {
    id: 'ips',
    label: 'IPS SD',
    shortLabel: 'IPS',
    tagline: 'Sejarah, Geografi, Ekonomi & ASEAN',
    topics: [
      'Letak geografis, zona waktu WIB/WITA/WIT & peta',
      'Kerajaan Nusantara, perjuangan & Proklamasi',
      'Kerja sama ASEAN & dampak globalisasi',
      'Kegiatan ekonomi, SDA & keberagaman budaya',
    ],
    tabActiveClass: 'bg-white dark:bg-[#1d2f28] text-amber-800 dark:text-amber-300 shadow-sm',
    badgeTextClass: 'text-amber-700 dark:text-amber-300',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
    accent: 'amber',
  },
  {
    id: 'ppkn',
    label: 'PPKn SD',
    shortLabel: 'PPKn',
    tagline: 'Pancasila, Konstitusi & Kewarganegaraan',
    topics: [
      'Analisis kasus pengamalan sila 1–5 Pancasila',
      'Keseimbangan hak, kewajiban & tanggung jawab',
      'Norma masyarakat, UUD 1945 & lembaga negara',
      'Bhinneka Tunggal Ika, musyawarah & persatuan',
    ],
    tabActiveClass: 'bg-white dark:bg-[#1d2f28] text-indigo-700 dark:text-indigo-300 shadow-sm',
    badgeTextClass: 'text-indigo-700 dark:text-indigo-300',
    softBgClass: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300',
    accent: 'indigo',
  },
];

export const SUBJECT_MAP: Record<Subject, SubjectMeta> = SUBJECT_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<Subject, SubjectMeta>
);

export function getSubjectLabel(subject: Subject | 'campuran'): string {
  if (subject === 'campuran') return 'Campuran 5 Mapel';
  return SUBJECT_MAP[subject].label;
}
