import React from 'react';
import { X } from 'lucide-react';

export type InfoModalKind = 'cara_belajar' | 'pendamping' | 'kisi_kisi' | null;

interface InfoModalProps {
  kind: InfoModalKind;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ kind, onClose }) => {
  if (!kind) return null;

  const content =
    kind === 'cara_belajar'
      ? {
          title: 'Cara Belajar Bersama Bimo',
          items: [
            {
              heading: '1. Pahami Konsep di Bimo Menjelaskan',
              body: 'Mulai dari visual interaktif: geser tangga satuan, putar sudut pandang kubus, dan tambahkan data turus.',
            },
            {
              heading: '2. Berlatih Santai di Mode Belajar',
              body: 'Tidak ada batas waktu. Setiap jawaban langsung menampilkan pembahasan langkah demi langkah.',
            },
            {
              heading: '3. Uji Diri di Mode Simulasi',
              body: 'Biasakan diri dengan penghitung waktu 12 menit, tombol Ragu-ragu, dan daftar nomor soal seperti ujian TKA.',
            },
          ],
        }
      : kind === 'pendamping'
        ? {
            title: 'Panduan Orang Tua & Guru',
            items: [
              {
                heading: 'Mulai dari Cek Kemampuan Awal',
                body: 'Gunakan tes 10 soal HOTS campuran 5 mata pelajaran dari beranda untuk melihat topik mana yang sudah kuat dan mana yang perlu latihan.',
              },
              {
                heading: 'Fokus pada Proses, Bukan Hanya Nilai',
                body: 'Bila anak keliru, buka Pembahasan Lengkap dan minta anak menceritakan ulang langkah mana yang terlewat.',
              },
              {
                heading: 'Cetak Laporan Perkembangan',
                body: 'Setiap sesi latihan menghasilkan peta penguasaan materi yang dapat dicetak melalui tombol Cetak Laporan.',
              },
            ],
          }
        : {
            title: 'Cakupan Latihan 5 Mata Pelajaran',
            items: [
              {
                heading: 'Matematika & Bahasa Indonesia SD (TKA)',
                body: 'Bilangan bulat, FPB/KPK, pecahan/diskon berlapis, kecepatan berpapasan & menyusul, geometri, kubus 3D, rata-rata; serta ide pokok campuran, inferensi, majas, kalimat efektif, dan ejaan EYD V.',
              },
              {
                heading: 'IPAS / Sains SD (latihan tambahan)',
                body: 'Rantai makanan, simbiosis, organ pernapasan/pencernaan/peredaran darah, rangkaian listrik seri-paralel, pesawat sederhana, sifat cahaya & bunyi, rotasi-revolusi bumi, gerhana, dan adaptasi.',
              },
              {
                heading: 'IPS & PPKn SD (latihan tambahan)',
                body: 'Zona waktu WIB/WITA/WIT, peta, sejarah Nusantara & Proklamasi, ASEAN, ekonomi, globalisasi; serta studi kasus Pancasila, hak & kewajiban, 4 norma, UUD 1945, lembaga negara, dan Bhinneka Tunggal Ika.',
              },
            ],
          };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#14201c] border border-slate-200 dark:border-emerald-900 shadow-2xl p-6 sm:p-7 space-y-5 animate-pop-in">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#1a2923] hover:bg-slate-200 dark:hover:bg-[#22352e] text-slate-600 dark:text-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {content.items.map((item) => (
            <div
              key={item.heading}
              className="rounded-2xl bg-[#f3f7f5] dark:bg-[#1a2923] border border-slate-200/70 dark:border-emerald-900/60 p-4 space-y-1"
            >
              <h3 className="font-display font-bold text-sm sm:text-base text-teal-800 dark:text-teal-300">
                {item.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="btn-tactile w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-display font-bold text-sm cursor-pointer"
        >
          Mengerti, Tutup
        </button>
      </div>
    </div>
  );
};
