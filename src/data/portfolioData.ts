export interface AcademicNote {
  id: string;
  category: 'Hukum Tata Negara' | 'Siyasah Syar\'iyyah' | 'Pengantar Ilmu Hukum';
  title: string;
  date: string;
  readTimeMinutes: number;
  excerpt: string;
  content: string[];
  references: string[];
  isDraftPlaceholder: boolean;
}

export interface CampusActivity {
  id: string;
  organization: string;
  role: string;
  period: string;
  institution: string;
  summary: string;
  statusLabel: string;
}

export interface AcademicInterest {
  number: string;
  id: 'constitutional' | 'siyasah' | 'legal-tech';
  title: string;
  subtitle: string;
  description: string;
  focusKeywords: string[];
}

export const PROFILE_INFO = {
  // PENTING: Pertahankan nama bersih tanpa gelar akademik apa pun
  fullName: 'Shafwan Makarim',
  monogram: 'SM',
  academicStatus: 'Mahasiswa Aktif · Hukum Tata Negara (Siyasah Syar\'iyyah)',
  faculty: 'Fakultas Syariah',
  university: 'Universitas Islam Negeri (UIN) Maulana Malik Ibrahim Malang',
  shortKicker: 'Mahasiswa Hukum Tata Negara · Fakultas Syariah UIN Malang',
  heroSummary:
    'Membangun fondasi keilmuan di bidang Hukum Tata Negara, Siyasah Syar\'iyyah, dan konstitusionalisme Indonesia, sembari mengeksplorasi peran teknologi digital serta kecerdasan buatan dalam riset dan penulisan hukum modern.',
  // GANTI VIDEO HERO: Arahkan ke file video lokal di /public/assets/aistudio/
  heroVideoUrl: '/assets/aistudio/animasi_utk_web_portofolio_35755528_1080p_14414748.mp4',
  heroPosterImage: '/assets/aistudio/awan_foto_profil_b0cc651f.jpeg',
  links: {
    linkedin: 'https://www.linkedin.com/in/shafwan-makarim/',
    github: 'https://github.com/shafwanmakarim',
    email: '260203110116@student.uin-malang.ac.id',
    googleWorkspace: {
      email: '260203110116@student.uin-malang.ac.id',
      chatUrl: 'https://chat.google.com/',
      defaultMeetTitle: 'Diskusi Akademik — Shafwan Makarim',
      defaultMeetDetails:
        'Undangan diskusi daring melalui Google Meet bersama Shafwan Makarim (260203110116@student.uin-malang.ac.id).',
    },
    whatsapp: {
      displayNumber: '+62 813-3175-1075',
      digits: '6281331751075',
      // GANTI PRETEXT WHATSAPP: Sesuaikan teks salam pembuka otomatis di bawah ini.
      defaultPretext:
        "Assalamu'alaikum warahmatullahi wabarakatuh, Saudara Shafwan Makarim. Saya mengunjungi portofolio akademik Anda dan ingin berdiskusi seputar Hukum Tata Negara, kajian Siyasah Syar'iyyah, atau kolaborasi proyek digital.",
    },
    featuredYouTubeUrl: 'https://youtu.be/niTg2QYi6QI?si=WxCvdbO0oDHyt_xw',
  },
};

export const CREDENTIAL_INFO = {
  badgeText: 'Terverifikasi Resmi · Google for Education',
  // GANTI DENGAN JUDUL LENGKAP SERTIFIKAT DI HALAMAN ACCREDIBLE
  certificateTitle: 'Google Certified Educator / Gemini AI Certification',
  issuer: 'Google for Education (via Accredible)',
  credentialId: 'f439a0fa-45cc-4275-b5e8-c94c7943695b',
  verificationUrl:
    'https://edu.google.accredible.com/f439a0fa-45cc-4275-b5e8-c94c7943695b?utm_source=linkedin&utm_medium=social',
  description:
    'Sertifikasi resmi yang memvalidasi penguasaan perangkat ekosistem digital Google for Education serta pemanfaatan teknologi kecerdasan buatan secara etis dan terstruktur untuk produktivitas riset akademik.',
};

export const ACADEMIC_INTERESTS: AcademicInterest[] = [
  {
    number: '01',
    id: 'constitutional',
    title: 'Hukum Konstitusi & Ketatanegaraan',
    subtitle: 'Sistem Pemerintahan & Lembaga Negara',
    description:
      'Mempelajari fondasi teori konstitusi, pembagian kekuasaan (trias politica), hubungan antarlembaga negara, serta dinamika penegakan konstitusionalisme dalam sistem ketatanegaraan Republik Indonesia.',
    focusKeywords: ['Teori Konstitusi', 'UUD NRI 1945', 'Check and Balances'],
  },
  {
    number: '02',
    id: 'siyasah',
    title: 'Siyasah Syar\'iyyah',
    subtitle: 'Tata Kelola & Pemikiran Politik Islam',
    description:
      'Mengkaji prinsip tata kelola pemerintahan, legitimasi kekuasaan, keadilan sosial, dan perumusan kebijakan publik dalam tradisi fikih siyasah yang berdialog dengan konteks negara-bangsa modern.',
    focusKeywords: ['Siyasah Dusturiyyah', 'Maqashid Syariah', 'Etika Publik'],
  },
  {
    number: '03',
    id: 'legal-tech',
    title: 'Literasi Digital & Legal Tech',
    subtitle: 'Riset Akademik & Repositori Terbuka',
    description:
      'Mengintegrasikan perangkat teknologi modern, pengelolaan arsip referensi digital di GitHub, serta pemanfaatan kecerdasan buatan yang bertanggung jawab untuk mendukung penelusuran literatur dan penulisan ilmiah.',
    focusKeywords: ['Riset Hukum Digital', 'AI Etis', 'Dokumentasi Terbuka'],
  },
];

// PERBARUI AKTIVITAS KAMPUS: Tambahkan atau sesuaikan pengalaman organisasi Anda seiring berjalannya semester.
export const CAMPUS_ACTIVITIES: CampusActivity[] = [
  {
    id: 'hmps-htn',
    organization: 'HMPS Hukum Tata Negara (Siyasah Syar\'iyyah)',
    role: 'Anggota Muda / Eksplorasi Divisi Keilmuan',
    period: 'Semester 1 · 2026',
    institution: 'Fakultas Syariah, UIN Malang',
    summary:
      'Berpartisipasi aktif dalam forum diskusi mahasiswa jurusan, orientasi keilmuan ketatanegaraan, serta pengenalan budaya literasi hukum di lingkungan Fakultas Syariah.',
    statusLabel: 'Draf Awal · Siap Diperbarui',
  },
  {
    id: 'debat-konstitusi',
    organization: 'Komunitas Kajian Hukum & Debat Konstitusi',
    role: 'Peserta Forum Kajian & Riset Dasar',
    period: 'Semester 1 · 2026',
    institution: 'Fakultas Syariah, UIN Malang',
    summary:
      'Melatih kemampuan argumentasi yuridis, analisis putusan Mahkamah Konstitusi secara bertahap, serta teknik penulisan esai ilmiah hukum tata negara.',
    statusLabel: 'Target Partisipasi Aktif',
  },
];

// PERBARUI CATATAN HUKUM: Ganti draf placeholder di bawah dengan esai kuliah atau ulasan buku Anda sendiri.
export const ACADEMIC_NOTES: AcademicNote[] = [
  {
    id: 'refleksi-pih',
    category: 'Pengantar Ilmu Hukum',
    title: 'Refleksi Pengantar Ilmu Hukum: Menemukan Makna Keadilan di Balik Norma',
    date: 'Oktober 2026',
    readTimeMinutes: 4,
    excerpt:
      'Catatan kuliah perdana mengenai bagaimana kaidah hukum bekerja menjaga keteraturan sosial sekaligus membedakan legalitas formal dengan substansi keadilan.',
    content: [
      'Pada minggu-minggu awal perkuliahan Pengantar Ilmu Hukum di Fakultas Syariah, pertanyaan paling mendasar yang muncul bukanlah sekadar pasal apa yang berlaku, melainkan mengapa manusia membutuhkan hukum sebagai instrumen keteraturan sosial.',
      'Melalui pembacaan terhadap pandangan klasik mengenai tujuan hukum—kepastian hukum, kemanfaatan, dan keadilan—saya mulai memahami bahwa hukum tidak pernah berdiri di ruang hampa. Ia berinteraksi terus-menerus dengan nilai moral masyarakat, struktur kekuasaan negara, dan kesadaran etik warga negara.',
      'Sebagai mahasiswa semester pertama, memahami fondasi konseptual antara rechtsidee (cita hukum) dan norma tertulis menjadi bekal penting sebelum melangkah lebih jauh ke kajian Hukum Tata Negara yang lebih spesifik.',
    ],
    references: [
      'Sudikno Mertokusumo, Mengenal Hukum: Suatu Pengantar.',
      'Satjipto Rahardjo, Ilmu Hukum.',
    ],
    isDraftPlaceholder: true,
  },
  {
    id: 'negara-hukum-siyasah',
    category: 'Siyasah Syar\'iyyah',
    title: 'Konsep Negara Hukum dalam Dialog Konstitusionalisme dan Siyasah Syar\'iyyah',
    date: 'November 2026',
    readTimeMinutes: 5,
    excerpt:
      'Eksplorasi awal mengenai titik temu prinsip supremasi hukum dalam Pasal 1 ayat (3) UUD NRI 1945 dengan asas amanah, musyawarah, dan keadilan dalam fikih siyasah.',
    content: [
      'Salah satu keunikan belajar di Jurusan Hukum Tata Negara (Siyasah Syar\'iyyah) adalah keharusan membaca dua tradisi besar secara berimbang: doktrin negara hukum modern (rechtsstaat dan rule of law) serta khazanah pemikiran politik Islam.',
      'Dalam prinsip Siyasah Dusturiyyah, kekuasaan pemerintahan bukanlah hak mutlak penguasa, melainkan amanah konstitusional yang dibatasi oleh prinsip keadilan (\'adalah), musyawarah (syura), dan perlindungan hak dasar warga negara demi kemaslahatan umum.',
      'Titik temu ini memperlihatkan bahwa gagasan pembatasan kekuasaan dalam konstitusionalisme Indonesia sangat selaras dengan semangat etis dalam hukum tata negara Islam, di mana hukum berada di atas kehendak subjektif pemegang otoritas.',
    ],
    references: [
      'Jimly Asshiddiqie, Konstitusi dan Konstitusionalisme Indonesia.',
      'Muhammad Iqbal, Fiqh Siyasah: Kontekstualisasi Doktrin Politik Islam.',
    ],
    isDraftPlaceholder: true,
  },
  {
    id: 'ulasan-literasi-ai-hukum',
    category: 'Hukum Tata Negara',
    title: 'Menata Arsip Riset Hukum di Era Kecerdasan Buatan: Catatan Metodologis',
    date: 'Desember 2026',
    readTimeMinutes: 4,
    excerpt:
      'Ulasan singkat tentang bagaimana mahasiswa hukum tingkat awal dapat memanfaatkan teknologi AI dan repositori digital tanpa mengabaikan verifikasi sumber primer.',
    content: [
      'Kemajuan perangkat kecerdasan buatan generatif membuka peluang besar bagi mahasiswa hukum dalam merangkum literatur, memetakan kerangka argumen, dan menyusun indeks catatan kuliah secara lebih sistematis.',
      'Namun dalam disiplin ilmu hukum, otoritas sumber primer—seperti naskah Undang-Undang Dasar, peraturan perundang-undangan, dan putusan pengadilan—tidak boleh digantikan oleh ringkasan algoritmik semata. Setiap kutipan dan kaidah tetap menuntut verifikasi manual yang ketat.',
      'Menggabungkan kedisiplinan metodologi hukum dengan dokumentasi terstruktur berbasis repositori digital merupakan kebiasaan akademik yang ingin saya bangun sejak semester pertama.',
    ],
    references: [
      'Pedoman Penulisan Karya Ilmiah Fakultas Syariah UIN Maulana Malik Ibrahim Malang.',
      'Google for Education, Responsible AI Literacy Framework.',
    ],
    isDraftPlaceholder: true,
  },
];
