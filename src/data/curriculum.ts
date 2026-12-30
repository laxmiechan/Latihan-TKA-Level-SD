import type { Lesson, Question, QuickTip, Riddle, Subject } from '../types';
import { MATH_HARD_QUESTIONS } from './questionsMathHard';
import { BAHASA_HARD_QUESTIONS } from './questionsBahasaHard';
import { IPA_QUESTIONS } from './questionsIpa';
import { IPS_QUESTIONS } from './questionsIps';
import { PPKN_QUESTIONS } from './questionsPpkn';

export const LESSONS: Lesson[] = [
  {
    id: 'operasi-hitung',
    subject: 'matematika',
    title: 'Operasi Hitung Campuran',
    shortDesc: 'Urutan mengerjakan yang benar · 5 langkah',
    seriesLabel: 'Seri 1 · Bilangan',
    masteryLabel: 'Operasi hitung campuran (Seri 1 · Bilangan)',
    colorScheme: 'amber',
    iconGlyph: 'ops',
    steps: [
      {
        headline: 'Jangan asal hitung dari kiri ke kanan!',
        accentWord: 'asal hitung',
        bimoText:
          'Kalau ada +, −, ×, dan : dalam satu soal, ada aturan urutan yang wajib diikuti supaya hasilnya tepat!',
        bimoMood: 'wave',
        interactiveMode: 'ops_intro',
      },
      {
        headline: 'Aturan Tangga Prioritas Operasi',
        accentWord: 'Prioritas',
        bimoText:
          'Pertama kerjakan tanda kurung ( ). Kedua kerjakan × dan : dari kiri ke kanan. Terakhir barulah + dan − dari kiri ke kanan.',
        bimoMood: 'thinking',
        interactiveMode: 'ops_order',
        highlightOps: 0,
      },
      {
        headline: 'Bagi dan Kali itu sama kuat!',
        accentWord: 'sama kuat',
        bimoText:
          'Di soal 42 : 7 × 2, pembagian ada di kiri jadi kerjakan 42 : 7 = 6 dulu, baru dikali 2 hasilnya 12.',
        bimoMood: 'happy',
        interactiveMode: 'ops_order',
        highlightOps: 1,
      },
      {
        headline: 'Ayo pecahkan 80 − 42 : 7 × 2 + 9',
        accentWord: 'pecahkan',
        bimoText:
          'Klik tombol langkah di papan tulis! Perhatikan bagaimana setiap bagian berubah menjadi satu angka sederhana.',
        bimoMood: 'happy',
        interactiveMode: 'ops_practice',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Ingat urutan ( ) → × ÷ → + − dari kiri ke kanan. Kamu pasti bisa!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Berapa hasil dari 20 + 12 : 4 × 3 ?',
          options: [
            { id: 'A', text: '24' },
            { id: 'B', text: '29' },
            { id: 'C', text: '21' },
            { id: 'D', text: '32' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Benar! 12 : 4 = 3, lalu 3 × 3 = 9, terakhir 20 + 9 = 29.',
          feedbackWrong: 'Coba lagi! Kerjakan 12 : 4 = 3 dulu, kalikan 3 jadi 9, lalu tambah 20.',
        },
      },
    ],
  },
  {
    id: 'tangga-satuan',
    subject: 'matematika',
    title: 'Tangga Satuan Panjang',
    shortDesc: 'Turun dikali 10, naik dibagi 10 · 5 langkah',
    seriesLabel: 'Seri 2 · Pengukuran',
    masteryLabel: 'Tangga satuan panjang (Seri 2 · Pengukuran)',
    colorScheme: 'sky',
    iconGlyph: 'ruler',
    steps: [
      {
        headline: 'Kenalan dengan 7 anak tangga panjang',
        accentWord: '7 anak tangga',
        bimoText:
          'Urutannya dari atas: km, hm, dam, m, dm, cm, mm. Mudah dihafal dengan kalimat seru: Kucing Hitam Dalam Mobil Desi Centil Mondar-mandir!',
        bimoMood: 'wave',
        interactiveMode: 'stairs_explore',
      },
      {
        headline: 'Turun tangga? Dikali 10 setiap langkah',
        accentWord: 'Dikali 10',
        bimoText:
          'Setiap turun 1 tangga, angkanya dikali 10 (atau geser koma ke kanan 1 langkah). Coba klik satuan asal dan tujuan di tangga!',
        bimoMood: 'happy',
        interactiveMode: 'stairs_explore',
      },
      {
        headline: 'Naik tangga? Dibagi 10 setiap langkah',
        accentWord: 'Dibagi 10',
        bimoText:
          'Sebaliknya, kalau naik 2 tangga dari cm ke m, bagi dengan 100 (geser koma ke kiri 2 langkah).',
        bimoMood: 'thinking',
        interactiveMode: 'stairs_example',
      },
      {
        headline: 'Selalu samakan satuan sebelum menjumlah',
        accentWord: 'samakan satuan',
        bimoText:
          'Misalnya 2 km + 350 m = 2.000 m + 350 m = 2.350 m. Jangan langsung menjumlah 2 + 350 ya!',
        bimoMood: 'happy',
        interactiveMode: 'stairs_example',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Hitung berapa langkah turun dari dam ke m!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Panjang pita Rina 3,5 m. Dalam satuan cm, panjang pita itu adalah ...',
          options: [
            { id: 'A', text: '35 cm' },
            { id: 'B', text: '350 cm' },
            { id: 'C', text: '3.500 cm' },
            { id: 'D', text: '0,35 cm' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Tepat sekali! Dari m ke cm turun 2 tangga, jadi 3,5 × 100 = 350 cm.',
          feedbackWrong: 'Dari m ke dm ke cm turun 2 tangga, artinya dikali 100.',
        },
      },
    ],
  },
  {
    id: 'ciri-segiempat',
    subject: 'matematika',
    title: 'Ciri-Ciri Segiempat',
    shortDesc: 'Sisi sejajar dan sudut siku-siku · 5 langkah',
    seriesLabel: 'Seri 2 · Geometri',
    masteryLabel: 'Ciri-ciri segiempat (Seri 2 · Geometri)',
    colorScheme: 'teal',
    iconGlyph: 'shape',
    steps: [
      {
        headline: 'Semua segiempat punya 4 sisi dan 4 sudut',
        accentWord: '4 sisi',
        bimoText:
          'Tapi tiap bangun punya ciri khas sendiri! Klik bangun-bangun segiempat di samping untuk melihat tanda sisi sejajar dan sudut siku-sikunya.',
        bimoMood: 'wave',
        interactiveMode: 'shape_explore',
      },
      {
        headline: 'Persegi vs Belah Ketupat',
        accentWord: 'Belah Ketupat',
        bimoText:
          'Keduanya punya 4 sisi sama panjang. Bedanya, Persegi semua sudutnya siku-siku (90°), sedangkan Belah Ketupat sudut berhadapannya yang sama besar.',
        bimoMood: 'thinking',
        interactiveMode: 'shape_compare',
      },
      {
        headline: 'Persegi Panjang vs Jajar Genjang',
        accentWord: 'Jajar Genjang',
        bimoText:
          'Sisi yang berhadapan sama panjang dan sejajar. Persegi Panjang sudutnya tegak lurus 90°, sedangkan Jajar Genjang terlihat sedikit miring.',
        bimoMood: 'happy',
        interactiveMode: 'shape_explore',
      },
      {
        headline: 'Trapesium hanya punya tepat sepasang sisi sejajar',
        accentWord: 'sepasang',
        bimoText:
          'Kalau ada segiempat yang punya sepasang sisi atas-bawah sejajar namun sisi kiri-kanannya tidak sejajar, itu pasti Trapesium!',
        bimoMood: 'happy',
        interactiveMode: 'shape_compare',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Baca tiap petunjuk ciri bangun dengan teliti sebelum memilih!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question:
            'Bangun segiempat yang memiliki tepat sepasang sisi sejajar dan tidak semua sisinya sama panjang adalah ...',
          options: [
            { id: 'A', text: 'Persegi' },
            { id: 'B', text: 'Jajar genjang' },
            { id: 'C', text: 'Trapesium' },
            { id: 'D', text: 'Belah ketupat' },
          ],
          correctId: 'C',
          feedbackCorrect: 'Hebat! Ciri paling mudah dari trapesium adalah punya tepat sepasang sisi sejajar.',
          feedbackWrong: 'Ingat, persegi, jajar genjang, dan belah ketupat punya DUA pasang sisi sejajar.',
        },
      },
    ],
  },
  {
    id: 'tampak-kubus',
    subject: 'matematika',
    title: 'Tampak Depan, Atas, Samping',
    shortDesc: 'Melihat susunan kubus dari tiga arah · 5 langkah',
    seriesLabel: 'Seri 2 · Geometri',
    masteryLabel: 'Tampak depan, atas, samping (Seri 2 · Geometri)',
    colorScheme: 'violet',
    iconGlyph: 'eyes',
    steps: [
      {
        headline: 'Bayangkan kamu melihat dari satu arah saja',
        accentWord: 'satu arah',
        bimoText:
          'Susunan kubus 3D bisa dilihat dari Depan, Atas, dan Kanan. Yang tampak hanyalah siluet atau tumpukan paling tinggi di setiap baris atau kolom!',
        bimoMood: 'wave',
        interactiveMode: 'cube_explore',
      },
      {
        headline: 'Tampak Depan: ambil yang paling tinggi per kolom',
        accentWord: 'paling tinggi',
        bimoText:
          'Dari depan, lihat setiap kolom dari kiri ke kanan. Yang tampak adalah tumpukan paling tinggi: kolom kiri 3, tengah 1, kanan 2.',
        bimoMood: 'happy',
        interactiveMode: 'cube_front',
      },
      {
        headline: 'Tampak Atas: seperti peta lantai dari langit',
        accentWord: 'peta lantai',
        bimoText:
          'Dari atas, kamu tidak melihat tingginya—hanya petak mana yang ada kubus dan mana yang kosong!',
        bimoMood: 'thinking',
        interactiveMode: 'cube_top',
      },
      {
        headline: 'Tampak Kanan: lihat tiap baris dari depan ke belakang',
        accentWord: 'tiap baris',
        bimoText:
          'Berdiri di sebelah kanan lalu lihat ke kiri. Baris depan paling tinggi 2 (kiri) dan baris belakang paling tinggi 3 (kanan).',
        bimoMood: 'happy',
        interactiveMode: 'cube_right',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Perhatikan kolom kiri, tengah, dan kanan pada susunan kubus!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question:
            'Jika kolom kiri ada 3 kubus, kolom tengah 1 kubus, dan kolom kanan 2 kubus, tinggi tampak depan dari kiri ke kanan adalah ...',
          options: [
            { id: 'A', text: '2 - 1 - 3' },
            { id: 'B', text: '3 - 1 - 2' },
            { id: 'C', text: '1 - 2 - 3' },
            { id: 'D', text: '3 - 2 - 1' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Mantap! Dari kiri ke kanan urutannya tepat: 3, 1, lalu 2.',
          feedbackWrong: 'Urutkan dari sisi paling kiri ke paling kanan ya!',
        },
      },
    ],
  },
  {
    id: 'turus-frekuensi',
    subject: 'matematika',
    title: 'Turus dan Tabel Frekuensi',
    shortDesc: 'Mencatat data dengan cepat · 5 langkah',
    seriesLabel: 'Seri 2 · Data',
    masteryLabel: 'Turus dan tabel frekuensi (Seri 2 · Data)',
    colorScheme: 'emerald',
    iconGlyph: 'tally',
    steps: [
      {
        headline: 'Turus bikin menghitung banyak data jadi cepat',
        accentWord: 'jadi cepat',
        bimoText:
          'Setiap 1 data digambar 1 garis tegak. Begitu sampai garis ke-5, kita ikat miring! Jadi 1 ikat nilainya selalu 5.',
        bimoMood: 'wave',
        interactiveMode: 'tally_explore',
      },
      {
        headline: 'Coba tambahkan buah ke tabel turus!',
        accentWord: 'tambahkan buah',
        bimoText:
          'Klik tombol +1 pada tiap buah di samping. Lihat bagaimana setiap 5 tanda otomatis terikat rapi!',
        bimoMood: 'happy',
        interactiveMode: 'tally_explore',
      },
      {
        headline: 'Cara membaca tabel frekuensi dengan teliti',
        accentWord: 'membaca tabel',
        bimoText:
          'Kolom Frekuensi adalah jumlah angka dari turus. Contoh: 2 ikat + 3 garis berarti 10 + 3 = 13 siswa.',
        bimoMood: 'thinking',
        interactiveMode: 'tally_read',
      },
      {
        headline: 'Menghitung selisih dan total data',
        accentWord: 'selisih dan total',
        bimoText:
          'Kalau ditanya "selisih", kurangkan angka terbesar dengan yang terkecil. Kalau ditanya "jumlah seluruhnya", tambahkan semuanya!',
        bimoMood: 'happy',
        interactiveMode: 'tally_read',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Hati-hati menghitung jumlah ikat 5-an dan sisa garisnya!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Ada 3 ikat turus lengkap dan 2 garis tambahan. Berapa nilai frekuensinya?',
          options: [
            { id: 'A', text: '12' },
            { id: 'B', text: '15' },
            { id: 'C', text: '17' },
            { id: 'D', text: '18' },
          ],
          correctId: 'C',
          feedbackCorrect: 'Pintar! (3 × 5) + 2 = 15 + 2 = 17.',
          feedbackWrong: 'Satu ikat nilainya 5. Jadi 3 ikat = 15, lalu tambah 2 garis.',
        },
      },
    ],
  },
  {
    id: 'ide-pokok',
    subject: 'bahasa',
    title: 'Ide Pokok Paragraf',
    shortDesc: 'Menemukan gagasan utama bacaan · 4 langkah',
    seriesLabel: 'Seri 1 · Membaca',
    masteryLabel: 'Menemukan ide pokok paragraf (Seri 1 · Membaca)',
    colorScheme: 'rose',
    iconGlyph: 'book',
    steps: [
      {
        headline: 'Ide pokok adalah inti yang dibicarakan paragraf',
        accentWord: 'inti',
        bimoText:
          'Setiap paragraf punya 1 kalimat utama dan beberapa kalimat penjelas. Ide pokok diambil dari inti kalimat utama!',
        bimoMood: 'wave',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Kenali paragraf Deduktif & Induktif',
        accentWord: 'Deduktif & Induktif',
        bimoText:
          'Paragraf Deduktif kalimat utamanya di awal. Paragraf Induktif kalimat utamanya di akhir, sering ditandai kata "oleh karena itu" atau "jadi".',
        bimoMood: 'thinking',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Pisahkan kalimat utama dari contoh-contoh',
        accentWord: 'kalimat utama',
        bimoText:
          'Perhatikan bacaan yang disorot di samping. Kalimat yang lain hanya menjelaskan manfaat dan contohnya saja.',
        bimoMood: 'happy',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Pilih ringkasan paling tepat yang mencakup seluruh isi paragraf!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question:
            'Pohon di halaman sekolah memberi banyak manfaat. Daunnya menghasilkan oksigen dan membuat udara sejuk. Akar pohon juga membantu menyerap air hujan. Ide pokok paragraf tersebut adalah ...',
          options: [
            { id: 'A', text: 'Manfaat pohon di halaman sekolah' },
            { id: 'B', text: 'Cara menanam pohon di sekolah' },
            { id: 'C', text: 'Jenis-jenis pohon rindang' },
            { id: 'D', text: 'Musim hujan di kota' },
          ],
          correctId: 'A',
          feedbackCorrect: 'Tepat sekali! Kalimat pertama adalah kalimat utama yang mencakup semua manfaat pohon.',
          feedbackWrong: 'Cek kalimat pertama: apa inti yang dijelaskan oleh kalimat kedua dan ketiga?',
        },
      },
    ],
  },
  {
    id: 'makna-kalimat',
    subject: 'bahasa',
    title: 'Makna Kata & Kalimat Efektif',
    shortDesc: 'Memahami kosakata baku & ringkas · 4 langkah',
    seriesLabel: 'Seri 2 · Kebahasaan',
    masteryLabel: 'Makna kata dan kalimat efektif (Seri 2 · Kebahasaan)',
    colorScheme: 'indigo',
    iconGlyph: 'spark',
    steps: [
      {
        headline: 'Kalimat efektif itu singkat, padat, dan jelas',
        accentWord: 'efektif',
        bimoText:
          'Hindari mengulang kata yang artinya sama, seperti "agar supaya" atau "sangat sekali". Cukup pakai satu saja!',
        bimoMood: 'wave',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Gunakan petunjuk dari kalimat sekitarnya',
        accentWord: 'petunjuk',
        bimoText:
          'Kalau bertemu kata sulit saat membaca soal TKA, baca kalimat sebelum dan sesudahnya untuk menebak maknanya dengan tepat.',
        bimoMood: 'thinking',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Perhatikan kata baku yang sering keluar',
        accentWord: 'kata baku',
        bimoText:
          'Contoh yang tepat: "apotek" (bukan apotik), "aktif" (bukan aktip), "nasihat" (bukan nasehat), dan "praktik" (bukan praktek).',
        bimoMood: 'happy',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Pilih kalimat yang paling ringkas, baku, dan tidak berulang!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Manakah kalimat efektif yang paling tepat?',
          options: [
            { id: 'A', text: 'Para siswa-siswa sedang berkumpul di lapangan.' },
            { id: 'B', text: 'Budi pergi ke apotik membeli obat.' },
            { id: 'C', text: 'Semua siswa kelas 6 mengikuti upacara pagi.' },
            { id: 'D', text: 'Siti sangat pintar sekali berhitung.' },
          ],
          correctId: 'C',
          feedbackCorrect: 'Keren! Kalimat C tidak mengulang kata jamak atau sifat dan memakai ejaan tepat.',
          feedbackWrong: 'Hati-hati pada "para siswa-siswa", "apotik", dan "sangat pintar sekali".',
        },
      },
    ],
  },
  {
    id: 'ekosistem-adaptasi',
    subject: 'ipa',
    title: 'Rantai Makanan & Adaptasi',
    shortDesc: 'Keseimbangan ekosistem dan simbiosis · 3 langkah',
    seriesLabel: 'Seri 1 · Ekologi',
    masteryLabel: 'Rantai makanan & adaptasi (Seri 1 · Ekologi)',
    colorScheme: 'emerald',
    iconGlyph: 'flask',
    steps: [
      {
        headline: 'Siapa memakan siapa dalam ekosistem?',
        accentWord: 'memakan siapa',
        bimoText:
          'Rantai makanan selalu dimulai dari produsen (tumbuhan hijau), diteruskan ke konsumen I, II, III, lalu berakhir di pengurai (jamur/bakteri).',
        bimoMood: 'wave',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Efek domino saat satu populasi hilang',
        accentWord: 'Efek domino',
        bimoText:
          'Jika katak di sawah habis diburu, populasi belalang melonjak naik sehingga panen padi turun, sementara ular kekurangan makanan!',
        bimoMood: 'thinking',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Analisis hubungan benalu dan pohon mangga!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Hubungan antara tali putri dengan tanaman inangnya termasuk simbiosis ...',
          options: [
            { id: 'A', text: 'Mutualisme' },
            { id: 'B', text: 'Komensalisme' },
            { id: 'C', text: 'Parasitisme' },
            { id: 'D', text: 'Amensalisme' },
          ],
          correctId: 'C',
          feedbackCorrect: 'Tepat! Tali putri menyerap sari makanan sehingga merugikan tanaman inang.',
          feedbackWrong: 'Tali putri tidak berklorofil dan mengambil nutrisi dari inangnya, jadi parasitisme.',
        },
      },
    ],
  },
  {
    id: 'energi-listrik-bumi',
    subject: 'ipa',
    title: 'Listrik, Gaya & Tata Surya',
    shortDesc: 'Rangkaian seri-paralel, rotasi & gerhana · 3 langkah',
    seriesLabel: 'Seri 2 · Fisika & Astronomi',
    masteryLabel: 'Listrik, gaya & tata surya (Seri 2 · Fisika)',
    colorScheme: 'teal',
    iconGlyph: 'spark',
    steps: [
      {
        headline: 'Rahasia rangkaian seri vs paralel',
        accentWord: 'seri vs paralel',
        bimoText:
          'Pada rangkaian seri, satu lampu putus membuat semuanya padam. Pada paralel, arus punya jalur cabang sehingga lampu lain tetap menyala!',
        bimoMood: 'happy',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Bumi berputar, musim pun berganti',
        accentWord: 'musim pun berganti',
        bimoText:
          'Rotasi Bumi (24 jam) membuat siang-malam dan perbedaan waktu. Revolusi Bumi (365¼ hari) bersama kemiringan sumbu 23,5° menyebabkan pergantian musim.',
        bimoMood: 'thinking',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Ingat rumus posisi gerhana: yang gelap selalu ada di belakang!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Posisi benda langit saat terjadi gerhana Bulan adalah ...',
          options: [
            { id: 'A', text: 'Matahari – Bulan – Bumi' },
            { id: 'B', text: 'Matahari – Bumi – Bulan' },
            { id: 'C', text: 'Bumi – Matahari – Bulan' },
            { id: 'D', text: 'Bulan – Matahari – Bumi' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Hebat! Saat purnama, Bulan masuk ke bayangan Bumi.',
          feedbackWrong: 'Karena Bulan yang gelap, posisi Bulan harus di belakang Bumi.',
        },
      },
    ],
  },
  {
    id: 'geografi-asean',
    subject: 'ips',
    title: 'Geografi, Waktu & ASEAN',
    shortDesc: 'Zona WIB/WITA/WIT, peta & kerja sama regional · 3 langkah',
    seriesLabel: 'Seri 1 · Geografi',
    masteryLabel: 'Geografi, waktu & ASEAN (Seri 1 · Geografi)',
    colorScheme: 'amber',
    iconGlyph: 'globe',
    steps: [
      {
        headline: 'Tiga zona waktu di Nusantara',
        accentWord: 'Tiga zona waktu',
        bimoText:
          'Indonesia membentang luas sehingga terbagi menjadi WIB, WITA (+1 jam dari WIB), dan WIT (+2 jam dari WIB).',
        bimoMood: 'wave',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Mengenal 5 pendiri ASEAN 1967',
        accentWord: 'pendiri ASEAN',
        bimoText:
          'Deklarasi Bangkok ditandatangani Indonesia, Malaysia, Singapura, Filipina, dan Thailand. Satu-satunya anggota tanpa laut adalah Laos!',
        bimoMood: 'happy',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Hitung selisih waktu ke arah timur!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Jika di Jakarta pukul 09.00 WIB, maka di Makassar (WITA) dan Jayapura (WIT) pukul ...',
          options: [
            { id: 'A', text: '08.00 WITA dan 07.00 WIT' },
            { id: 'B', text: '10.00 WITA dan 11.00 WIT' },
            { id: 'C', text: '10.00 WITA dan 12.00 WIT' },
            { id: 'D', text: '11.00 WITA dan 12.00 WIT' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Benar! Ke timur ditambah 1 jam per zona: +1 untuk WITA, +2 untuk WIT.',
          feedbackWrong: 'Ke arah timur waktu selalu lebih cepat (+1 WITA, +2 WIT).',
        },
      },
    ],
  },
  {
    id: 'sejarah-ekonomi',
    subject: 'ips',
    title: 'Sejarah & Kegiatan Ekonomi',
    shortDesc: 'Kerajaan, Proklamasi & rantai ekonomi · 3 langkah',
    seriesLabel: 'Seri 2 · Sejarah & Ekonomi',
    masteryLabel: 'Sejarah & ekonomi (Seri 2 · Sejarah)',
    colorScheme: 'sky',
    iconGlyph: 'book',
    steps: [
      {
        headline: 'Mengapa perjuangan berubah pasca-1908?',
        accentWord: 'pasca-1908',
        bimoText:
          'Sebelum 1908 perlawanan masih kedaerahan dan mudah diadu domba. Sejak Budi Utomo (1908), perjuangan beralih ke organisasi modern dan persatuan!',
        bimoMood: 'thinking',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Tiga tahap kegiatan ekonomi',
        accentWord: 'kegiatan ekonomi',
        bimoText:
          'Produksi membuat/mengolah barang, distribusi menyalurkan ke pembeli, dan konsumsi menggunakan barang untuk memenuhi kebutuhan.',
        bimoMood: 'happy',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Pilih perundingan yang menghasilkan pengakuan kedaulatan 1949!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Perundingan tahun 1949 di Den Haag yang mengakui kedaulatan Indonesia adalah ...',
          options: [
            { id: 'A', text: 'Linggarjati' },
            { id: 'B', text: 'Renville' },
            { id: 'C', text: 'Konferensi Meja Bundar (KMB)' },
            { id: 'D', text: 'Roem-Royen' },
          ],
          correctId: 'C',
          feedbackCorrect: 'Tepat! KMB dipimpin Mohammad Hatta dan membuahkan pengakuan kedaulatan.',
          feedbackWrong: 'Ingat urutan: Linggarjati – Renville – Roem-Royen – KMB (puncak 1949).',
        },
      },
    ],
  },
  {
    id: 'pancasila-kasus',
    subject: 'ppkn',
    title: 'Nilai Pancasila & Bhinneka',
    shortDesc: 'Studi kasus sila 1–5 dan toleransi · 3 langkah',
    seriesLabel: 'Seri 1 · Pancasila',
    masteryLabel: 'Nilai Pancasila & Bhinneka (Seri 1)',
    colorScheme: 'indigo',
    iconGlyph: 'shield',
    steps: [
      {
        headline: 'Bedakan sila ke-2, ke-3, dan ke-5',
        accentWord: 'sila ke-2, ke-3, dan ke-5',
        bimoText:
          'Sila 2 fokus pada kemanusiaan/empati sesama. Sila 3 pada persatuan lintas suku. Sila 5 pada keadilan sosial dan keseimbangan hak.',
        bimoMood: 'happy',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Makna bulu Garuda Pancasila',
        accentWord: 'bulu Garuda',
        bimoText:
          'Sayap 17, ekor 8, pangkal ekor 19, dan leher 45. Semuanya membentuk tanggal Proklamasi 17 Agustus 1945!',
        bimoMood: 'thinking',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Pilih sikap terbaik saat pendapatmu kalah dalam musyawarah!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Sikap yang sesuai sila ke-4 setelah hasil musyawarah diputuskan adalah ...',
          options: [
            { id: 'A', text: 'Menolak menjalankan karena usulan sendiri tidak dipilih.' },
            { id: 'B', text: 'Menerima dan melaksanakan keputusan bersama dengan ikhlas.' },
            { id: 'C', text: 'Mengabaikan keputusan rapat kelas.' },
            { id: 'D', text: 'Memaksa ketua kelas mengulang pemungutan suara terus-menerus.' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Mantap! Itulah cerminan jiwa demokratis dan dewasa.',
          feedbackWrong: 'Keputusan musyawarah wajib ditaati semua peserta rapat.',
        },
      },
    ],
  },
  {
    id: 'hak-norma-lembaga',
    subject: 'ppkn',
    title: 'Hak, Norma & Lembaga Negara',
    shortDesc: 'UUD 1945, 4 norma & Trias Politika · 3 langkah',
    seriesLabel: 'Seri 2 · Konstitusi',
    masteryLabel: 'Hak, norma & lembaga negara (Seri 2)',
    colorScheme: 'violet',
    iconGlyph: 'shield',
    steps: [
      {
        headline: 'Empat norma dan sanksinya',
        accentWord: 'Empat norma',
        bimoText:
          'Agama (dosa), kesusilaan (hati nurani/penyesalan), kesopanan (teguran warga), dan hukum (denda/penjara tertulis oleh negara).',
        bimoMood: 'wave',
        interactiveMode: 'passage_explore',
      },
      {
        headline: 'Mengenal tugas DPR, MK, dan BPK',
        accentWord: 'DPR, MK, dan BPK',
        bimoText:
          'DPR membuat UU bersama Presiden, MK menguji UU terhadap UUD 1945, dan BPK memeriksa pengelolaan keuangan negara.',
        bimoMood: 'happy',
        interactiveMode: 'passage_main_idea',
      },
      {
        headline: 'Giliranmu mencoba!',
        accentWord: 'Giliranmu',
        bimoText: 'Kenali pasal penting UUD 1945!',
        bimoMood: 'celebrate',
        interactiveMode: 'mini_quiz',
        miniQuiz: {
          question: 'Pasal 31 UUD 1945 menjamin hak warga negara dalam bidang ...',
          options: [
            { id: 'A', text: 'Kebebasan beragama' },
            { id: 'B', text: 'Pendidikan nasional' },
            { id: 'C', text: 'Pertahanan laut' },
            { id: 'D', text: 'Perekonomian koperasi' },
          ],
          correctId: 'B',
          feedbackCorrect: 'Tepat! Pasal 31 mengatur hak dan kewajiban pendidikan dasar.',
          feedbackWrong: 'Ingat: Pasal 29 Agama, 31 Pendidikan, 33 Ekonomi.',
        },
      },
    ],
  },
];

export const MATH_BELAJAR_QUESTIONS: Question[] = [
  {
    id: 'm-bel-1',
    subject: 'matematika',
    topicId: 'operasi-hitung',
    topicLabel: 'Operasi Hitung Campuran',
    seriesLabel: 'Seri 1 · Bilangan',
    promptIntro: 'Di papan tulis kelas 6 terdapat tantangan berhitung dari Bu Sari.',
    questionText: 'Hasil dari operasi hitung di papan tulis adalah ...',
    visual: {
      type: 'chalkboard',
      title: 'Latihan Pagi Kelas 6',
      expression: '36 + 24 : (8 − 2) × 5',
      teacherNote: 'Bu Sari: "Selesaikan yang di dalam tanda kurung terlebih dahulu, ya!"',
    },
    options: [
      { id: 'A', text: '50' },
      { id: 'B', text: '60' },
      { id: 'C', text: '56' },
      { id: 'D', text: '48' },
    ],
    correctOptionId: 'C',
    explanationSteps: [
      'Kerjakan dalam kurung: 8 − 2 = 6.',
      'Soalnya menjadi: 36 + 24 : 6 × 5.',
      'Kerjakan bagi dan kali dari kiri: 24 : 6 = 4, lalu 4 × 5 = 20.',
      'Terakhir jumlahkan: 36 + 20 = 56.',
    ],
    bimoTip: 'Tanda kurung selalu jadi prioritas pertama!',
  },
  {
    id: 'm-bel-2',
    subject: 'matematika',
    topicId: 'tangga-satuan',
    topicLabel: 'Tangga Satuan Panjang',
    seriesLabel: 'Seri 2 · Pengukuran',
    promptIntro: 'Dina menyiapkan pita sepanjang 4,2 meter untuk menghias mading.',
    questionText: 'Panjang pita Dina jika diubah ke sentimeter (cm) adalah ...',
    visual: {
      type: 'stairs',
      fromValue: 4.2,
      fromUnit: 'm',
      toUnit: 'cm',
      note: 'Hitung jumlah anak tangga dari m turun ke cm!',
    },
    options: [
      { id: 'A', text: '420 cm' },
      { id: 'B', text: '42 cm' },
      { id: 'C', text: '4.200 cm' },
      { id: 'D', text: '402 cm' },
    ],
    correctOptionId: 'A',
    explanationSteps: [
      'Dari m ke dm turun 1 tangga (×10).',
      'Dari dm ke cm turun 1 tangga lagi (×10).',
      'Total turun 2 tangga berarti dikali 100.',
      '4,2 × 100 = 420 cm.',
    ],
    bimoTip: 'Setiap turun 1 tangga, geser koma ke kanan 1 angka.',
  },
  {
    id: 'm-bel-3',
    subject: 'matematika',
    topicId: 'ciri-segiempat',
    topicLabel: 'Ciri-Ciri Segiempat',
    seriesLabel: 'Seri 2 · Geometri',
    promptIntro: 'Perhatikan petunjuk ciri-ciri bangun segiempat pada kartu.',
    questionText: 'Bangun datar yang sesuai dengan ciri-ciri tersebut adalah ...',
    visual: {
      type: 'shape',
      shapeId: 'trapesium',
      label: 'Tebak Bangun Misterius',
      clues: [
        'Memiliki 4 sisi dan 4 titik sudut.',
        'Memiliki tepat sepasang sisi sejajar.',
        'Sisi miringnya tidak sejajar satu sama lain.',
      ],
    },
    options: [
      { id: 'A', text: 'Persegi panjang' },
      { id: 'B', text: 'Jajar genjang' },
      { id: 'C', text: 'Layang-layang' },
      { id: 'D', text: 'Trapesium' },
    ],
    correctOptionId: 'D',
    explanationSteps: [
      'Persegi panjang dan jajar genjang punya DUA pasang sisi sejajar.',
      'Layang-layang tidak punya sisi yang sejajar.',
      'Trapesium memiliki TEPAT sepasang sisi sejajar.',
    ],
    bimoTip: 'Kata kunci "tepat sepasang sisi sejajar" selalu merujuk ke trapesium.',
  },
  {
    id: 'm-bel-4',
    subject: 'matematika',
    topicId: 'tampak-kubus',
    topicLabel: 'Tampak Depan, Atas, Samping',
    seriesLabel: 'Seri 2 · Geometri',
    promptIntro: 'Raka menyusun beberapa kubus satuan seperti pada gambar.',
    questionText: 'Bagaimana tampilan susunan kubus jika dilihat dari sisi kanan?',
    visual: {
      type: 'cubes',
      grid: [
        [2, 2, 1],
        [1, 0, 1],
      ],
      askView: 'right',
      note: 'Berdirilah di arah panah hijau (Kanan).',
    },
    options: [
      { id: 'A', text: 'Kiri 2, Kanan 1', miniProjection: [2, 1] },
      { id: 'B', text: 'Kiri 1, Kanan 2', miniProjection: [1, 2] },
      { id: 'C', text: 'Kiri 2, Kanan 2', miniProjection: [2, 2] },
      { id: 'D', text: 'Kiri 1, Kanan 1', miniProjection: [1, 1] },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Saat melihat dari kanan, baris depan berada di sebelah kirimu.',
      'Tinggi tertinggi pada baris depan [1, 0, 1] adalah 1.',
      'Tinggi tertinggi pada baris belakang [2, 2, 1] adalah 2.',
      'Jadi dari kiri ke kanan tampak: 1 lalu 2.',
    ],
    bimoTip: 'Bayangkan kamu berdiri tepat di ujung panah Kanan.',
  },
  {
    id: 'm-bel-5',
    subject: 'matematika',
    topicId: 'turus-frekuensi',
    topicLabel: 'Turus dan Tabel Frekuensi',
    seriesLabel: 'Seri 2 · Data',
    promptIntro: 'Tabel berikut mencatat hobi siswa kelas 6 SD Harapan.',
    questionText: 'Jumlah seluruh siswa yang didata pada tabel adalah ...',
    visual: {
      type: 'tally',
      title: 'Hobi Siswa Kelas 6',
      rows: [
        { label: 'Menggambar', count: 11, color: '#f59e0b' },
        { label: 'Membaca', count: 9, color: '#0284c7' },
        { label: 'Futsal', count: 14, color: '#059669' },
        { label: 'Musik', count: 6, color: '#8b5cf6' },
      ],
    },
    options: [
      { id: 'A', text: '40 siswa' },
      { id: 'B', text: '38 siswa' },
      { id: 'C', text: '42 siswa' },
      { id: 'D', text: '36 siswa' },
    ],
    correctOptionId: 'A',
    explanationSteps: [
      'Menggambar = 11 siswa, Membaca = 9 siswa (11 + 9 = 20).',
      'Futsal = 14 siswa, Musik = 6 siswa (14 + 6 = 20).',
      'Total seluruh siswa = 20 + 20 = 40 siswa.',
    ],
    bimoTip: 'Pasangkan angka supaya bulat 20 + 20 agar lebih cepat menghitung!',
  },
];

export const MATH_SIMULASI_QUESTIONS: Question[] = [
  {
    id: 'm-sim-1',
    subject: 'matematika',
    topicId: 'operasi-hitung',
    topicLabel: 'Operasi Hitung Campuran',
    seriesLabel: 'Seri 1 · Bilangan',
    promptIntro: 'Pak Anwar memberi kuis setiap hari Jumat. Soal kuis minggu ini tertulis di papan tulis.',
    questionText: 'Hasil dari soal kuis di papan tulis adalah ...',
    visual: {
      type: 'chalkboard',
      title: 'Kuis Matematika Jumat Ceria',
      subtitle: 'Tantangan Hari Ini',
      expression: '80 − 42 : 7 × 2 + 9',
      teacherNote: 'Pak Anwar: "Ingat urutan pengerjaan, ya. Jawaban benar dapat bintang!"',
    },
    options: [
      { id: 'A', text: '77' },
      { id: 'B', text: '86' },
      { id: 'C', text: '59' },
      { id: 'D', text: '68' },
    ],
    correctOptionId: 'A',
    explanationSteps: [
      'Kerjakan pembagian di kiri dulu: 42 : 7 = 6.',
      'Lanjutkan perkalian: 6 × 2 = 12.',
      'Sekarang menjadi: 80 − 12 + 9.',
      'Hitung dari kiri: 80 − 12 = 68, lalu 68 + 9 = 77.',
    ],
    bimoTip: 'Jangan kerjakan 12 + 9 dulu sebelum 80 − 12!',
  },
  {
    id: 'm-sim-2',
    subject: 'matematika',
    topicId: 'tangga-satuan',
    topicLabel: 'Tangga Satuan Panjang',
    seriesLabel: 'Seri 2 · Pengukuran',
    promptIntro: 'Sebuah tim pramuka menempuh jalur penjelajahan seperti catatan berikut.',
    questionText: 'Total panjang jalur yang ditempuh dalam satuan meter (m) adalah ...',
    visual: {
      type: 'stairs',
      fromValue: 2.5,
      fromUnit: 'km',
      toUnit: 'm',
      extraText: '2,5 km + 350 m − 80 dam = ... m',
      note: 'Ubah semuanya menjadi meter terlebih dahulu.',
    },
    options: [
      { id: 'A', text: '1.950 m' },
      { id: 'B', text: '2.150 m' },
      { id: 'C', text: '2.050 m' },
      { id: 'D', text: '2.850 m' },
    ],
    correctOptionId: 'C',
    explanationSteps: [
      '2,5 km = 2,5 × 1.000 = 2.500 m.',
      '350 m sudah dalam satuan meter.',
      '80 dam = 80 × 10 = 800 m.',
      '2.500 + 350 − 800 = 2.850 − 800 = 2.050 m.',
    ],
    bimoTip: 'Hati-hati pada tanda minus (−) di depan 80 dam.',
  },
  {
    id: 'm-sim-3',
    subject: 'matematika',
    topicId: 'ciri-segiempat',
    topicLabel: 'Ciri-Ciri Segiempat',
    seriesLabel: 'Seri 2 · Geometri',
    promptIntro: 'Perhatikan sifat-sifat segiempat di kartu sebelah kiri.',
    questionText: 'Manakah bangun segiempat yang memenuhi seluruh sifat tersebut?',
    visual: {
      type: 'shape',
      shapeId: 'persegi',
      label: 'Kartu Sifat Bangun Datar',
      clues: [
        'Keempat sisinya sama panjang.',
        'Keempat sudutnya siku-siku (90°).',
        'Dua diagonalnya sama panjang dan saling tegak lurus.',
      ],
    },
    options: [
      { id: 'A', text: 'Belah ketupat' },
      { id: 'B', text: 'Persegi' },
      { id: 'C', text: 'Persegi panjang' },
      { id: 'D', text: 'Jajar genjang' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Keempat sisi sama panjang dimiliki oleh persegi dan belah ketupat.',
      'Keempat sudut siku-siku (90°) hanya dimiliki persegi dan persegi panjang.',
      'Gabungan kedua sifat tersebut adalah Persegi.',
    ],
    bimoTip: 'Persegi adalah bangun paling "sempurna" di keluarga segiempat.',
  },
  {
    id: 'm-sim-4',
    subject: 'matematika',
    topicId: 'tampak-kubus',
    topicLabel: 'Tampak Depan, Atas, Samping',
    seriesLabel: 'Seri 2 · Geometri',
    promptIntro: 'Amati susunan kubus yang dibuat dari balok kayu di samping.',
    questionText: 'Gambar tampak depan susunan kubus tersebut adalah ...',
    visual: {
      type: 'cubes',
      grid: [
        [3, 1, 0],
        [0, 1, 2],
      ],
      askView: 'front',
      note: 'Lihat dari arah panah jingga (Depan).',
    },
    options: [
      { id: 'A', text: '3 - 2 - 1', miniProjection: [3, 2, 1] },
      { id: 'B', text: '2 - 1 - 3', miniProjection: [2, 1, 3] },
      { id: 'C', text: '3 - 0 - 2', miniProjection: [3, 0, 2] },
      { id: 'D', text: '3 - 1 - 2', miniProjection: [3, 1, 2] },
    ],
    correctOptionId: 'D',
    explanationSteps: [
      'Kolom kiri: maksimum(3, 0) = 3.',
      'Kolom tengah: maksimum(1, 1) = 1.',
      'Kolom kanan: maksimum(0, 2) = 2.',
      'Jadi tinggi dari kiri ke kanan adalah 3 - 1 - 2.',
    ],
    bimoTip: 'Ambil tumpukan tertinggi dari tiap kolom!',
  },
  {
    id: 'm-sim-5',
    subject: 'matematika',
    topicId: 'turus-frekuensi',
    topicLabel: 'Turus dan Tabel Frekuensi',
    seriesLabel: 'Seri 2 · Data',
    promptIntro: 'Hasil survei buah kesukaan siswa tercatat dalam tabel turus berikut.',
    questionText: 'Berapa selisih banyak siswa yang menyukai Apel dan Jeruk?',
    visual: {
      type: 'tally',
      title: 'Buah Kesukaan Siswa',
      rows: [
        { label: 'Mangga', count: 12, color: '#f59e0b' },
        { label: 'Jeruk', count: 8, color: '#fb923c' },
        { label: 'Apel', count: 15, color: '#ef4444' },
        { label: 'Pisang', count: 5, color: '#eab308' },
      ],
    },
    options: [
      { id: 'A', text: '6 siswa' },
      { id: 'B', text: '7 siswa' },
      { id: 'C', text: '8 siswa' },
      { id: 'D', text: '23 siswa' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Hitung Apel: 3 ikat turus = 15 siswa.',
      'Hitung Jeruk: 1 ikat + 3 garis = 8 siswa.',
      'Selisih = 15 − 8 = 7 siswa.',
    ],
    bimoTip: 'Selisih berarti dikurangi, bukan dijumlahkan!',
  },
];

export const BAHASA_BELAJAR_QUESTIONS: Question[] = [
  {
    id: 'b-bel-1',
    subject: 'bahasa',
    topicId: 'ide-pokok',
    topicLabel: 'Ide Pokok Paragraf',
    seriesLabel: 'Seri 1 · Membaca',
    promptIntro: 'Bacalah paragraf pendek berikut dengan saksama.',
    questionText: 'Ide pokok dari paragraf tersebut adalah ...',
    visual: {
      type: 'passage',
      title: 'Kebiasaan Membaca Pagi',
      category: 'Teks Informasi',
      paragraphs: [
        'Membiasakan membaca 15 menit setiap pagi memberi dampak besar bagi siswa SD. Kosakata anak bertambah lebih cepat saat membaca beragam cerita. Selain itu, kemampuan memahami soal cerita pun ikut meningkat.',
      ],
    },
    options: [
      { id: 'A', text: 'Jenis buku cerita yang disukai anak SD' },
      { id: 'B', text: 'Manfaat membaca 15 menit setiap pagi' },
      { id: 'C', text: 'Cara mengerjakan soal cerita matematika' },
      { id: 'D', text: 'Jadwal pelajaran sekolah dasar' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Kalimat pertama adalah kalimat utama: membahas dampak besar membaca 15 menit setiap pagi.',
      'Kalimat kedua dan ketiga menjelaskan contoh manfaatnya (kosakata & memahami soal cerita).',
    ],
    bimoTip: 'Cek apakah kalimat pertama sudah merangkum seluruh isi paragraf!',
  },
  {
    id: 'b-bel-2',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Perhatikan kata yang dicetak tebal di dalam bacaan.',
    questionText: 'Makna kata "lestari" pada kalimat tersebut adalah ...',
    visual: {
      type: 'passage',
      title: 'Menjaga Sungai Bersih',
      category: 'Kosakata',
      paragraphs: [
        'Seluruh warga bekerja bakti membersihkan sungai setiap bulan agar ekosistem air tetap lestari. Sampah plastik dipilah supaya tidak mencemari sungai.',
      ],
      highlightSentence: 'ekosistem air tetap lestari',
    },
    options: [
      { id: 'A', text: 'Tetap seperti semula dan tidak rusak' },
      { id: 'B', text: 'Berubah menjadi sangat ramai' },
      { id: 'C', text: 'Kering saat musim kemarau' },
      { id: 'D', text: 'Meluap ketika hujan deras' },
    ],
    correctOptionId: 'A',
    explanationSteps: [
      'Petunjuk konteks: warga membersihkan sungai dan memilah sampah plastik.',
      'Tujuannya agar kondisi air tetap terjaga, tidak rusak, dan bertahan lama (lestari).',
    ],
    bimoTip: 'Gunakan petunjuk dari tindakan warga di kalimat yang sama.',
  },
  {
    id: 'b-bel-3',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Pilihlah kalimat yang sesuai dengan kaidah kalimat efektif.',
    questionText: 'Kalimat manakah yang paling efektif dan baku?',
    visual: {
      type: 'passage',
      title: 'Aturan Kalimat Efektif',
      category: 'Tata Bahasa',
      paragraphs: [
        'Kalimat efektif tidak mengulang kata bermakna sama (misalnya: "para siswa-siswa" atau "sangat besar sekali") serta memakai kata baku sesuai KBBI.',
      ],
    },
    options: [
      { id: 'A', text: 'Semua murid-murid wajib hadir pagi ini.' },
      { id: 'B', text: 'Ibu membeli obat di apotek dekat pasar.' },
      { id: 'C', text: 'Ia belajar rajin agar supaya lulus ujian.' },
      { id: 'D', text: 'Suasana di kelas sangat sepi sekali.' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'A mengulang jamak ("semua murid-murid"), C mengulang ("agar supaya"), D mengulang ("sangat sepi sekali").',
      'B menggunakan kata baku "apotek" dan struktur yang ringkas.',
    ],
    bimoTip: 'Kalau ada dua kata yang artinya sama berdampingan, coret salah satu!',
  },
  {
    id: 'b-bel-4',
    subject: 'bahasa',
    topicId: 'ide-pokok',
    topicLabel: 'Ide Pokok Paragraf',
    seriesLabel: 'Seri 1 · Membaca',
    promptIntro: 'Tentukan informasi tersurat dari bacaan berikut.',
    questionText: 'Mengapa Edo membawa botol minum sendiri ke sekolah?',
    visual: {
      type: 'passage',
      title: 'Gerakan Kurangi Plastik',
      category: 'Pemahaman Bacaan',
      paragraphs: [
        'Sejak bulan lalu, sekolah Edo menjalankan gerakan kurangi plastik. Setiap siswa diminta membawa botol minum sendiri dari rumah. Dengan cara itu, tumpukan sampah gelas plastik di kantin berkurang lebih dari separuhnya.',
      ],
    },
    options: [
      { id: 'A', text: 'Karena kantin sekolah sedang tutup' },
      { id: 'B', text: 'Untuk mengikuti gerakan mengurangi sampah plastik' },
      { id: 'C', text: 'Karena air minum di rumah lebih mahal' },
      { id: 'D', text: 'Supaya tasnya terasa lebih berat' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Kalimat pertama dan kedua menyatakan hubungan sebab-akibat dengan jelas.',
      'Membawa botol sendiri bertujuan mengurangi sampah plastik di sekolah.',
    ],
    bimoTip: 'Jawaban tersurat pasti tertulis langsung di dalam teks!',
  },
  {
    id: 'b-bel-5',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Bacalah cerita singkat tentang Nisa.',
    questionText: 'Sifat tokoh Nisa yang paling menonjol adalah ...',
    visual: {
      type: 'passage',
      title: 'Dompet di Lapangan',
      category: 'Teks Fiksi',
      paragraphs: [
        'Saat pulang sekolah, Nisa menemukan sebuah dompet di tepi lapangan. Tanpa membukanya, ia langsung menyerahkan dompet itu ke ruang guru agar bisa diumumkan kepada pemiliknya.',
      ],
    },
    options: [
      { id: 'A', text: 'Pemalu' },
      { id: 'B', text: 'Jujur' },
      { id: 'C', text: 'Ceroboh' },
      { id: 'D', text: 'Sombong' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Nisa menemukan barang bukan miliknya dan langsung menyerahkannya tanpa mengambil isinya.',
      'Tindakan tersebut menunjukkan sikap jujur dan dapat dipercaya.',
    ],
    bimoTip: 'Kenali sifat tokoh dari perbuatan dan ucapannya.',
  },
];

export const BAHASA_SIMULASI_QUESTIONS: Question[] = [
  {
    id: 'b-sim-1',
    subject: 'bahasa',
    topicId: 'ide-pokok',
    topicLabel: 'Ide Pokok Paragraf',
    seriesLabel: 'Seri 1 · Membaca',
    promptIntro: 'Bacalah paragraf ini untuk menemukan letak kalimat utamanya.',
    questionText: 'Ide pokok paragraf tersebut terdapat pada kalimat yang berisi ...',
    visual: {
      type: 'passage',
      title: 'Hemat Listrik di Rumah',
      category: 'Paragraf Induktif',
      paragraphs: [
        'Lampu ruang tamu dimatikan saat siang hari. Kipas angin juga dicabut ketika tidak dipakai. Televisi segera dimatikan begitu acara selesai. Oleh karena itu, keluarga Bayu selalu berhasil menghemat listrik setiap bulan.',
      ],
    },
    options: [
      { id: 'A', text: 'Cara mematikan kipas angin yang rusak' },
      { id: 'B', text: 'Keberhasilan keluarga Bayu menghemat listrik' },
      { id: 'C', text: 'Harga lampu hemat energi di toko' },
      { id: 'D', text: 'Acara televisi kesukaan Bayu' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Kata penanda "Oleh karena itu" di kalimat terakhir menunjukkan paragraf Induktif.',
      'Jadi kesimpulan / ide pokoknya ada di akhir: keluarga Bayu berhasil menghemat listrik.',
    ],
    bimoTip: 'Waspadai kata "Oleh karena itu" atau "Jadi" di akhir paragraf!',
  },
  {
    id: 'b-sim-2',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Amati penggunaan ungkapan dalam bacaan berikut.',
    questionText: 'Arti ungkapan "ringan tangan" dalam kalimat tersebut adalah ...',
    visual: {
      type: 'passage',
      title: 'Sahabat yang Baik',
      category: 'Ungkapan',
      paragraphs: [
        'Farhan dikenal sebagai anak yang ringan tangan di kelasnya. Ia selalu sigap membantu teman yang kesulitan merapikan buku atau membersihkan papan tulis.',
      ],
      highlightSentence: 'ringan tangan',
    },
    options: [
      { id: 'A', text: 'Suka menolong' },
      { id: 'B', text: 'Mudah lelah' },
      { id: 'C', text: 'Cepat marah' },
      { id: 'D', text: 'Gemar menggambar' },
    ],
    correctOptionId: 'A',
    explanationSteps: [
      'Kalimat berikutnya menjelaskan bahwa Farhan selalu membantu temannya.',
      'Artinya ungkapan "ringan tangan" bermakna suka menolong.',
    ],
    bimoTip: 'Jangan artikan ungkapan kata per kata; lihat konteks kalimatnya.',
  },
  {
    id: 'b-sim-3',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Perhatikan ketepatan ejaan kata baku pada pilihan jawaban.',
    questionText: 'Manakah deretan kata baku yang seluruhnya BENAR?',
    visual: {
      type: 'passage',
      title: 'Uji Kata Baku',
      category: 'Ejaan PUEBI',
      paragraphs: [
        'Dalam penulisan laporan dan surat resmi, gunakan bentuk baku sesuai Kamus Besar Bahasa Indonesia (KBBI).',
      ],
    },
    options: [
      { id: 'A', text: 'apotik, aktip, nasehat' },
      { id: 'B', text: 'apotek, aktif, nasihat' },
      { id: 'C', text: 'apotek, aktip, nasihat' },
      { id: 'D', text: 'apotik, aktif, nasehat' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Bentuk baku: apotek (pakai e), aktif (pakai f), nasihat (pakai i).',
    ],
    bimoTip: 'Ingat tiga kata favorit ujian ini: apotek, aktif, nasihat!',
  },
  {
    id: 'b-sim-4',
    subject: 'bahasa',
    topicId: 'ide-pokok',
    topicLabel: 'Ide Pokok Paragraf',
    seriesLabel: 'Seri 1 · Membaca',
    promptIntro: 'Simak paragraf tentang persiapan pentas seni.',
    questionText: 'Pesan amanat yang paling sesuai dari cerita tersebut adalah ...',
    visual: {
      type: 'passage',
      title: 'Latihan Paduan Suara',
      category: 'Amanat Cerita',
      paragraphs: [
        'Awalnya suara kelompok Tari tidak kompak. Namun, berkat latihan rutin dan saling mendengarkan arahan ketua regu, mereka akhirnya meraih juara pertama saat lomba antar sekolah.',
      ],
    },
    options: [
      { id: 'A', text: 'Hadiah lomba selalu berupa piala besar.' },
      { id: 'B', text: 'Kerja sama dan latihan rutin membawa keberhasilan.' },
      { id: 'C', text: 'Lomba menyanyi hanya untuk kelas atas.' },
      { id: 'D', text: 'Ketua regu harus menyanyi paling keras.' },
    ],
    correctOptionId: 'B',
    explanationSteps: [
      'Perubahan dari "tidak kompak" menjadi "juara pertama" terjadi karena latihan rutin dan saling mendengarkan.',
      'Amanat yang dapat diteladani adalah kerja sama dan latihan rutin.',
    ],
    bimoTip: 'Amanat selalu berupa nasihat baik yang bisa diterapkan dalam hidup sehari-hari.',
  },
  {
    id: 'b-sim-5',
    subject: 'bahasa',
    topicId: 'makna-kalimat',
    topicLabel: 'Makna Kata & Kalimat Efektif',
    seriesLabel: 'Seri 2 · Kebahasaan',
    promptIntro: 'Perhatikan kalimat rumpang berikut.',
    questionText: 'Kata hubung yang paling tepat untuk melengkapi kalimat adalah ...',
    visual: {
      type: 'passage',
      title: 'Melengkapi Kalimat',
      category: 'Konjungsi',
      paragraphs: [
        'Lani tetap datang tepat waktu ke sekolah ... pagi itu turun hujan cukup deras.',
      ],
    },
    options: [
      { id: 'A', text: 'karena' },
      { id: 'B', text: 'sehingga' },
      { id: 'C', text: 'meskipun' },
      { id: 'D', text: 'atau' },
    ],
    correctOptionId: 'C',
    explanationSteps: [
      'Datang tepat waktu bertolak belakang dengan kondisi turun hujan deras.',
      'Kata hubung pertentangan yang tepat adalah "meskipun".',
    ],
    bimoTip: 'Bacalah kembali kalimat lengkapnya untuk memastikan rasanya alami.',
  },
];

export const DIAGNOSTIC_QUESTIONS: Question[] = [
  MATH_HARD_QUESTIONS[2],
  MATH_HARD_QUESTIONS[5],
  BAHASA_HARD_QUESTIONS[0],
  BAHASA_HARD_QUESTIONS[1],
  IPA_QUESTIONS[0],
  IPA_QUESTIONS[5],
  IPS_QUESTIONS[0],
  IPS_QUESTIONS[8],
  PPKN_QUESTIONS[0],
  PPKN_QUESTIONS[7],
];

export const QUICK_TIPS: QuickTip[] = [
  {
    id: 'tip-kabataku',
    title: 'Jurus Cepat Urutan Hitung (KuKaBaTaKu)',
    subject: 'matematika',
    durationLabel: '40 detik',
    summary: 'Hafalkan satu urutan pasti supaya tidak pernah terjebak soal hitung campuran!',
    steps: [
      '1. Ku — Kurung ( ) selalu dikerjakan lebih dulu.',
      '2. KaBa — Kali (×) dan Bagi (:) sama kuat, kerjakan dari kiri!',
      '3. TaKu — Tambah (+) dan Kurang (−) sama kuat, kerjakan dari kiri!',
    ],
    formula: '( )  →  × / :  →  + / −',
    example: '80 − 42 : 7 × 2 + 9 = 80 − 6 × 2 + 9 = 80 − 12 + 9 = 77',
    color: 'sky',
  },
  {
    id: 'tip-tangga',
    title: 'Trik Geser Koma Tangga Panjang',
    subject: 'matematika',
    durationLabel: '42 detik',
    summary: 'Tidak perlu repot perkalian bersusun panjang untuk mengubah km, m, hingga mm.',
    steps: [
      'Hafal urutannya: km – hm – dam – m – dm – cm – mm.',
      'Turun 1 tangga → geser koma ke KANAN 1 langkah (atau tambah satu 0).',
      'Naik 1 tangga → geser koma ke KIRI 1 langkah (atau coret satu 0).',
    ],
    formula: 'Turun = × 10   |   Naik = : 10',
    example: '2,5 km → (turun 3) → 2.500 m',
    color: 'amber',
  },
  {
    id: 'tip-idepokok',
    title: 'Detektif Ide Pokok 10 Detik',
    subject: 'bahasa',
    durationLabel: '40 detik',
    summary: 'Cara cepat membedakan kalimat utama dengan kalimat penjelas tanpa bingung.',
    steps: [
      'Baca kalimat PERTAMA dan TERAKHIR terlebih dahulu.',
      'Kalau kalimat terakhir ada kata "Jadi / Oleh karena itu", ambil yang terakhir.',
      'Pastikan ide pokok bersifat umum dan mencakup contoh-contoh di paragraf.',
    ],
    formula: 'Awal = Deduktif   |   Akhir = Induktif',
    example: '"...Oleh karena itu, keluarga Bayu berhasil menghemat listrik."',
    color: 'emerald',
  },
  {
    id: 'tip-listrik-gerhana',
    title: 'Rumus Cepat Gerhana & Lensa Mata',
    subject: 'ipa',
    durationLabel: '35 detik',
    summary: 'Tidak akan tertukar lagi antara gerhana Matahari/Bulan serta miopi/hipermetropi.',
    steps: [
      'Gerhana Bulan: Matahari – Bumi – Bulan (Bulan gelap di belakang).',
      'Miopi (rabun jauh) → lensa Minus / cekung (−).',
      'Hipermetropi (rabun dekat) → lensa Plus / cembung (+).',
    ],
    formula: 'M–B–Bu = Bulan   |   Miopi = Cekung (−)',
    example: 'Aliran arus di cabang paralel tetap jalan walau satu cabang putus.',
    color: 'teal',
  },
  {
    id: 'tip-zona-waktu',
    title: 'Hitung Cepat WIB, WITA, dan WIT',
    subject: 'ips',
    durationLabel: '30 detik',
    summary: 'Selesaikan soal pesawat lintas zona waktu dalam hitungan detik.',
    steps: [
      'Hitung dulu jam tiba memakai zona waktu keberangkatan.',
      'Bergerak ke timur (WIB→WITA→WIT): tambah +1 jam tiap pindah zona.',
      'Bergerak ke barat (WIT→WITA→WIB): kurangi −1 jam tiap pindah zona.',
    ],
    formula: 'WIB  +1→  WITA  +1→  WIT',
    example: '08.00 WIB + terbang 5 jam = 13.00 WIB = 15.00 WIT.',
    color: 'rose',
  },
  {
    id: 'tip-pasal-norma',
    title: 'Kode Hafal Pasal & 4 Norma PPKn',
    subject: 'ppkn',
    durationLabel: '45 detik',
    summary: 'Peta ringkas pasal UUD 1945 dan sanksi norma yang paling sering diujikan.',
    steps: [
      'Agama = 29, Bela Negara = 30, Pendidikan = 31, Ekonomi = 33.',
      'Sanksi hati nurani = Kesusilaan; teguran warga = Kesopanan.',
      'DPR = UU, MK = Uji UU ke UUD 1945, BPK = Keuangan Negara.',
    ],
    formula: '29 Agama · 31 Didik · 33 Ekonomi',
    example: 'Bulu Garuda: Sayap 17 · Ekor 8 · Pangkal 19 · Leher 45.',
    color: 'indigo',
  },
];

export const RIDDLES: Riddle[] = [
  {
    id: 'rid-1',
    level: 1,
    title: 'Misteri Permen Kotak Ajaib',
    category: 'Logika Bilangan',
    story:
      'Bimo menyimpan beberapa permen di kotak. Setelah diberi 8 permen lagi oleh Dina, lalu dibagi rata ke 4 temannya, setiap teman mendapat 5 permen.',
    clue: 'Hitung mundur dari akhir ke awal! 4 teman × 5 permen = ...',
    options: [
      { id: 'A', text: '12 permen' },
      { id: 'B', text: '14 permen' },
      { id: 'C', text: '20 permen' },
      { id: 'D', text: '10 permen' },
    ],
    correctId: 'A',
    explanation: 'Total sebelum dibagi: 4 × 5 = 20 permen. Kurangi pemberian Dina: 20 − 8 = 12 permen.',
    starsReward: 2,
  },
  {
    id: 'rid-2',
    level: 2,
    title: 'Rahasia Tinggi Menara Buku',
    category: 'Perbandingan',
    story:
      'Tumpukan buku A lebih tinggi dari B. Tumpukan C lebih rendah dari B, tetapi lebih tinggi dari D. Manakah tumpukan buku yang PALING tinggi?',
    clue: 'Susun urutannya dari kiri (tertinggi) ke kanan (terendah).',
    options: [
      { id: 'A', text: 'Tumpukan B' },
      { id: 'B', text: 'Tumpukan C' },
      { id: 'C', text: 'Tumpukan A' },
      { id: 'D', text: 'Tumpukan D' },
    ],
    correctId: 'C',
    explanation: 'Urutan dari paling tinggi: A > B > C > D. Jadi tumpukan A paling tinggi!',
    starsReward: 2,
  },
  {
    id: 'rid-3',
    level: 3,
    title: 'Angka Kembar Misterius',
    category: 'Tebak Angka',
    story:
      'Aku adalah bilangan dua angka. Jumlah kedua angkaku adalah 9. Angka satuanku 3 lebih besar dari angka puluhanku. Siapakah aku?',
    clue: 'Coba pasangan angka yang jumlahnya 9: (1,8), (2,7), (3,6), (4,5).',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '36' },
      { id: 'C', text: '27' },
      { id: 'D', text: '63' },
    ],
    correctId: 'B',
    explanation: '3 + 6 = 9 dan satuan (6) − puluhan (3) = 3. Jadi jawabannya 36!',
    starsReward: 3,
  },
  {
    id: 'rid-4',
    level: 4,
    title: 'Lomba Lari Kura-kura & Kelinci',
    category: 'Satuan Panjang',
    story:
      'Soni berlari sejauh 1,2 km. Raka berlari sejauh 1.350 m. Fajar berlari sejauh 125 dam. Siapa yang berlari PALING jauh?',
    clue: 'Ubah semuanya menjadi satuan meter (m).',
    options: [
      { id: 'A', text: 'Soni' },
      { id: 'B', text: 'Raka' },
      { id: 'C', text: 'Fajar' },
      { id: 'D', text: 'Semua sama jauh' },
    ],
    correctId: 'B',
    explanation: 'Soni = 1.200 m, Raka = 1.350 m, Fajar = 1.250 m. Jadi Raka paling jauh!',
    starsReward: 3,
  },
  {
    id: 'rid-5',
    level: 5,
    title: 'Tiga Kotak Pensil',
    category: 'Logika Kata',
    story:
      'Ada 3 kotak pensil: Merah, Biru, dan Kuning. Kotak yang berisi pensil warna bukan yang Biru dan bukan yang paling kanan. Kotak Biru ada di tengah. Kotak mana yang berisi pensil warna?',
    clue: 'Kalau Biru di tengah, yang bukan paling kanan dan bukan Biru ada di sebelah kiri.',
    options: [
      { id: 'A', text: 'Merah (atau Kuning jika di kiri)' },
      { id: 'B', text: 'Biru' },
      { id: 'C', text: 'Kotak paling kanan' },
      { id: 'D', text: 'Kotak paling kiri' },
    ],
    correctId: 'D',
    explanation: 'Biru di tengah, bukan paling kanan, maka pasti kotak paling kiri!',
    starsReward: 3,
  },
  {
    id: 'rid-6',
    level: 6,
    title: 'Pola Jam Rahasia Bimo',
    category: 'Pola Bilangan',
    story:
      'Bimo menyalakan lampu taman mengikuti pola menit: 06.05, 06.12, 06.19, 06.26, ... Pada pukul berapa lampu menyala berikutnya?',
    clue: 'Cari selisih menit antar dua waktu berurutan.',
    options: [
      { id: 'A', text: '06.31' },
      { id: 'B', text: '06.33' },
      { id: 'C', text: '06.35' },
      { id: 'D', text: '06.32' },
    ],
    correctId: 'B',
    explanation: 'Pola bertambah +7 menit setiap kali. 26 + 7 = 33, jadi pukul 06.33!',
    starsReward: 3,
  },
];

export const HARD_QUESTIONS: Question[] = [
  ...MATH_HARD_QUESTIONS,
  ...BAHASA_HARD_QUESTIONS,
  ...IPA_QUESTIONS,
  ...IPS_QUESTIONS,
  ...PPKN_QUESTIONS,
];

export const ALL_QUESTIONS: Question[] = [
  ...MATH_BELAJAR_QUESTIONS,
  ...MATH_SIMULASI_QUESTIONS,
  ...MATH_HARD_QUESTIONS,
  ...BAHASA_BELAJAR_QUESTIONS,
  ...BAHASA_SIMULASI_QUESTIONS,
  ...BAHASA_HARD_QUESTIONS,
  ...IPA_QUESTIONS,
  ...IPS_QUESTIONS,
  ...PPKN_QUESTIONS,
];

export const SUBJECT_QUESTION_COUNTS: Record<Subject, number> = {
  matematika:
    MATH_BELAJAR_QUESTIONS.length + MATH_SIMULASI_QUESTIONS.length + MATH_HARD_QUESTIONS.length,
  bahasa:
    BAHASA_BELAJAR_QUESTIONS.length +
    BAHASA_SIMULASI_QUESTIONS.length +
    BAHASA_HARD_QUESTIONS.length,
  ipa: IPA_QUESTIONS.length,
  ips: IPS_QUESTIONS.length,
  ppkn: PPKN_QUESTIONS.length,
};

function takeBalancedMix(pool: Question[], count: number): Question[] {
  const bySubject = new Map<Subject, Question[]>();
  for (const q of pool) {
    const arr = bySubject.get(q.subject) ?? [];
    arr.push(q);
    bySubject.set(q.subject, arr);
  }
  const subjects = Array.from(bySubject.keys());
  const out: Question[] = [];
  let cursor = 0;
  while (out.length < Math.min(count, pool.length)) {
    let added = false;
    for (const s of subjects) {
      const list = bySubject.get(s) ?? [];
      if (cursor < list.length && out.length < count) {
        out.push(list[cursor]);
        added = true;
      }
    }
    if (!added) break;
    cursor += 1;
  }
  return out;
}

export function getQuestionsByModeAndSubject(
  mode: 'belajar' | 'simulasi' | 'diagnostik',
  subject: Subject | 'campuran',
  desiredCount: number = 10
): Question[] {
  if (mode === 'diagnostik') return DIAGNOSTIC_QUESTIONS;

  if (subject === 'campuran') {
    const pool = mode === 'simulasi' ? HARD_QUESTIONS : ALL_QUESTIONS;
    if (desiredCount >= pool.length) return pool;
    return takeBalancedMix(pool, desiredCount);
  }

  let pool: Question[];
  if (subject === 'matematika') {
    pool =
      mode === 'simulasi'
        ? [...MATH_HARD_QUESTIONS, ...MATH_SIMULASI_QUESTIONS]
        : [...MATH_BELAJAR_QUESTIONS, ...MATH_HARD_QUESTIONS, ...MATH_SIMULASI_QUESTIONS];
  } else if (subject === 'bahasa') {
    pool =
      mode === 'simulasi'
        ? [...BAHASA_HARD_QUESTIONS, ...BAHASA_SIMULASI_QUESTIONS]
        : [...BAHASA_BELAJAR_QUESTIONS, ...BAHASA_HARD_QUESTIONS, ...BAHASA_SIMULASI_QUESTIONS];
  } else if (subject === 'ipa') {
    pool = mode === 'simulasi' ? [...IPA_QUESTIONS].reverse() : IPA_QUESTIONS;
  } else if (subject === 'ips') {
    pool = mode === 'simulasi' ? [...IPS_QUESTIONS].reverse() : IPS_QUESTIONS;
  } else {
    pool = mode === 'simulasi' ? [...PPKN_QUESTIONS].reverse() : PPKN_QUESTIONS;
  }

  if (desiredCount >= pool.length) return pool;
  return pool.slice(0, desiredCount);
}
