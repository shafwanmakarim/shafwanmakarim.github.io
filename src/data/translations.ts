import type { Locale } from '../utils/i18n';
import {
  ACADEMIC_INTERESTS,
  ACADEMIC_NOTES,
  CAMPUS_ACTIVITIES,
  CREDENTIAL_INFO,
  PROFILE_INFO,
  type AcademicInterest,
  type AcademicNote,
  type CampusActivity,
} from './portfolioData';

export type NoteCategoryKey =
  | 'all'
  | 'constitutional'
  | 'siyasah'
  | 'intro-law';

export interface LocalizedAcademicNote extends Omit<AcademicNote, 'category'> {
  categoryKey: Exclude<NoteCategoryKey, 'all'>;
  categoryLabel: string;
}

export interface PortfolioCopy {
  documentTitle: string;
  brandName: string;
  monogram: string;
  nav: {
    mainAriaLabel: string;
    mobileAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageGroupLabel: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
    connectCta: string;
    connectLinkedIn: string;
    githubProfile: string;
    linkedinAriaLabel: string;
    githubAriaLabel: string;
    items: Array<{ href: string; label: string }>;
  };
  hero: {
    shortKicker: string;
    fullName: string;
    summary: string;
    linkedinCta: string;
    githubCta: string;
    videoTitle: string;
    replayCta: string;
    muteLabel: string;
    unmuteLabel: string;
    tapForSoundCta: string;
    videoFallbackHint: string;
    captionLeft: string;
    captionRight: string;
    stats: {
      statusLabel: string;
      statusValue: string;
      programLabel: string;
      programValue: string;
      facultyLabel: string;
      facultyValue: string;
      certLabel: string;
      certValue: string;
    };
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: [string, string, string];
    dossierTitle: string;
    dossierSubtitle: string;
    fields: {
      fullNameLabel: string;
      fullNameValue: string;
      universityLabel: string;
      universityValue: string;
      facultyProgramLabel: string;
      facultyProgramValue: string;
      studyStageLabel: string;
      studyStageValue: string;
    };
    quote: string;
  };
  interests: {
    kicker: string;
    heading: string;
    description: string;
    items: AcademicInterest[];
  };
  certification: {
    kicker: string;
    heading: string;
    badgeText: string;
    certificateTitle: string;
    description: string;
    issuerLabel: string;
    issuerValue: string;
    credentialIdLabel: string;
    copyIdLabel: string;
    copyIdAriaLabel: string;
    copiedLabel: string;
    verifyCta: string;
    verifyHint: string;
  };
  notesSection: {
    kicker: string;
    heading: string;
    description: string;
    filterGroupAriaLabel: string;
    categories: Array<{ key: NoteCategoryKey; label: string }>;
    activitiesHeading: string;
    activities: CampusActivity[];
    notesHeading: string;
    emptyState: string;
    draftLabel: string;
    readNoteCta: string;
    readNoteAriaPrefix: string;
    notes: LocalizedAcademicNote[];
  };
  noteModal: {
    closeAriaLabel: string;
    referencesHeading: string;
    draftFooter: string;
    academicFooter: string;
    doneReadingCta: string;
  };
  featuredVideo: {
    kicker: string;
    heading: string;
    description: string;
    watchCta: string;
    videoTitle: string;
    captionLeft: string;
  };
  footer: {
    kicker: string;
    heading: string;
    description: string;
    linkedinLabel: string;
    githubLabel: string;
    emailPrefix: string;
    googleMeetLabel: string;
    googleMeetShortLabel: string;
    googleMeetTitle: string;
    googleMeetDetails: string;
    googleChatTitle: string;
    copyChatAriaLabel: string;
    copyLabel: string;
    copiedLabel: string;
    openChatLabel: string;
    whatsappPrefix: string;
    whatsappPretext: string;
    copyright: string;
    facultyNote: string;
  };
  whatsappWidget: {
    openAriaLabel: string;
    closeAriaLabel: string;
    triggerLabel: string;
    pretextLabel: string;
    resetLabel: string;
    placeholder: string;
    sendCta: string;
    defaultPretext: string;
  };
  pwa: {
    installApp: string;
    installIos: string;
    iosModalTitle: string;
    iosCloseAriaLabel: string;
    iosStep1Prefix: string;
    iosStep1Strong: string;
    iosStep1Suffix: string;
    iosStep2Prefix: string;
    iosStep2Strong: string;
    iosUnderstood: string;
  };
  offline: {
    bannerText: string;
  };
}

const ID_CATEGORY_KEY_MAP: Record<AcademicNote['category'], Exclude<NoteCategoryKey, 'all'>> = {
  'Hukum Tata Negara': 'constitutional',
  'Siyasah Syar\'iyyah': 'siyasah',
  'Pengantar Ilmu Hukum': 'intro-law',
};

export const PORTFOLIO_TRANSLATIONS: Record<Locale, PortfolioCopy> = {
  id: {
    documentTitle: 'Shafwan Makarim — Portofolio Akademik Hukum Tata Negara',
    brandName: PROFILE_INFO.fullName,
    monogram: PROFILE_INFO.monogram,
    nav: {
      mainAriaLabel: 'Navigasi utama',
      mobileAriaLabel: 'Navigasi seluler',
      openMenuLabel: 'Buka menu navigasi',
      closeMenuLabel: 'Tutup menu navigasi',
      languageGroupLabel: 'Pilih bahasa',
      switchToDarkLabel: 'Aktifkan mode gelap',
      switchToLightLabel: 'Aktifkan mode terang',
      connectCta: 'Terhubung',
      connectLinkedIn: 'Terhubung di LinkedIn',
      githubProfile: 'GitHub Profile',
      linkedinAriaLabel: 'Profil LinkedIn Shafwan Makarim',
      githubAriaLabel: 'Profil GitHub Shafwan Makarim',
      items: [
        { href: '#tentang', label: 'Tentang' },
        { href: '#minat-kajian', label: 'Minat Kajian' },
        { href: '#sertifikasi', label: 'Sertifikasi' },
        { href: '#catatan-hukum', label: 'Catatan Hukum' },
        { href: '#kontak', label: 'Kontak' },
      ],
    },
    hero: {
      shortKicker: PROFILE_INFO.shortKicker,
      fullName: PROFILE_INFO.fullName,
      summary: PROFILE_INFO.heroSummary,
      linkedinCta: 'Terhubung di LinkedIn',
      githubCta: 'GitHub Profile',
      videoTitle: 'Video sambutan portofolio Shafwan Makarim',
      replayCta: 'Putar Ulang',
      muteLabel: 'Bisukan suara',
      unmuteLabel: 'Aktifkan suara',
      tapForSoundCta: 'Aktifkan Suara',
      videoFallbackHint: 'Potret Akademik Shafwan Makarim',
      captionLeft: 'Video Sambutan Akademik',
      captionRight: 'UIN Malang',
      stats: {
        statusLabel: 'Status Akademik',
        statusValue: 'Mahasiswa Aktif',
        programLabel: 'Program Studi',
        programValue: 'Hukum Tata Negara (Siyasah Syar\'iyyah)',
        facultyLabel: 'Fakultas & Kampus',
        facultyValue: 'Fakultas Syariah · UIN Malang',
        certLabel: 'Sertifikasi Digital',
        certValue: 'Google for Education Verified',
      },
    },
    about: {
      kicker: 'Tentang Saya',
      heading: 'Membangun Arsip Intelektual Sejak Semester Pertama',
      paragraphs: [
        `Sebagai mahasiswa baru di Fakultas Syariah ${PROFILE_INFO.university}, saya memandang portofolio ini bukan sekadar etalase pencapaian, melainkan ruang dokumentasi perjalanan intelektual sejak semester pertama menempuh studi hukum.`,
        "Ketertarikan utama saya berpusat pada persinggungan antara hukum positif Indonesia, teori konstitusi, dan khazanah pemikiran politik Islam (Siyasah Syar'iyyah). Memahami bagaimana norma konstitusional merumuskan keadilan sekaligus membatasi kekuasaan negara menuntut ketekunan membaca, ketajaman analisis, serta keterbukaan terhadap perspektif lintas tradisi.",
        'Di samping kajian hukum normatif dan historis, saya juga menaruh perhatian besar pada penguatan literasi teknologi modern. Mengelola catatan kuliah secara terstruktur, membangun repositori digital, dan memahami penggunaan kecerdasan buatan yang etis adalah bagian dari ikhtiar menyiapkan diri menghadapi praktik dan riset hukum kontemporer.',
      ],
      dossierTitle: 'Catatan Profil Akademik',
      dossierSubtitle: 'Ringkasan identitas studi dan arah pengembangan keilmuan.',
      fields: {
        fullNameLabel: 'Nama Lengkap',
        fullNameValue: PROFILE_INFO.fullName,
        universityLabel: 'Universitas',
        universityValue: PROFILE_INFO.university,
        facultyProgramLabel: 'Fakultas & Jurusan',
        facultyProgramValue: `${PROFILE_INFO.faculty} · Hukum Tata Negara (Siyasah Syar'iyyah)`,
        studyStageLabel: 'Tahap Studi',
        studyStageValue: 'Semester 1 (Angkatan 2026)',
      },
      quote:
        '“Fondasi keilmuan yang kokoh lahir dari kesetiaan membaca sumber primer, kejujuran metodologis, dan keberanian berdialog dengan zaman.”',
    },
    interests: {
      kicker: 'Minat Kajian & Pengembangan Diri',
      heading: 'Tiga Pilar Fokus Keilmuan',
      description:
        'Peta minat kajian yang menjadi arah pembelajaran, pembacaan literatur, dan eksplorasi proyek akademik selama masa studi sarjana.',
      items: ACADEMIC_INTERESTS,
    },
    certification: {
      kicker: 'Sertifikasi & Lisensi Resmi',
      heading: 'Kredensial Digital Terverifikasi',
      badgeText: CREDENTIAL_INFO.badgeText,
      certificateTitle: CREDENTIAL_INFO.certificateTitle,
      description: CREDENTIAL_INFO.description,
      issuerLabel: 'Penerbit Resmi',
      issuerValue: CREDENTIAL_INFO.issuer,
      credentialIdLabel: 'ID Kredensial',
      copyIdLabel: 'Salin ID',
      copyIdAriaLabel: 'Salin ID Kredensial',
      copiedLabel: 'Tersalin',
      verifyCta: 'Verifikasi Kredensial Asli',
      verifyHint: 'Tautan verifikasi publik melalui platform Accredible',
    },
    notesSection: {
      kicker: 'Catatan Kuliah, Esai & Aktivitas Kampus',
      heading: 'Dokumentasi Studi & Keterlibatan Kampus',
      description:
        'Ruang arsip bertahap untuk mencatat keterlibatan organisasi mahasiswa serta refleksi bacaan hukum sejak awal perkuliahan.',
      filterGroupAriaLabel: 'Filter kategori catatan hukum',
      categories: [
        { key: 'all', label: 'Semua' },
        { key: 'constitutional', label: 'Hukum Tata Negara' },
        { key: 'siyasah', label: 'Siyasah Syar\'iyyah' },
        { key: 'intro-law', label: 'Pengantar Ilmu Hukum' },
      ],
      activitiesHeading: 'Aktivitas & Organisasi',
      activities: CAMPUS_ACTIVITIES,
      notesHeading: 'Catatan Hukum & Ulasan Buku',
      emptyState: 'Belum ada catatan pada kategori ini.',
      draftLabel: 'Draf Refleksi Mahasiswa',
      readNoteCta: 'Baca Catatan',
      readNoteAriaPrefix: 'Baca catatan',
      notes: ACADEMIC_NOTES.map((note) => ({
        ...note,
        categoryKey: ID_CATEGORY_KEY_MAP[note.category],
        categoryLabel: note.category,
      })),
    },
    noteModal: {
      closeAriaLabel: 'Tutup pembaca catatan',
      referencesHeading: 'Daftar Rujukan Awal',
      draftFooter: 'Draf catatan kuliah · Semester 1',
      academicFooter: 'Catatan akademik',
      doneReadingCta: 'Selesai Membaca',
    },
    featuredVideo: {
      kicker: 'Video Pilihan',
      heading: 'Dokumentasi & Tautan YouTube',
      description:
        'Simak tayangan video pilihan melalui tautan YouTube berikut sebelum menghubungi untuk diskusi akademik maupun kolaborasi digital.',
      watchCta: 'Tonton di YouTube',
      videoTitle: 'Video pilihan YouTube — Shafwan Makarim',
      captionLeft: 'YouTube · Tautan Langsung',
    },
    footer: {
      kicker: 'Korespondensi & Diskusi',
      heading: 'Terbuka untuk Dialog Keilmuan dan Kolaborasi Digital',
      description:
        "Mari berdiskusi seputar Hukum Tata Negara, kajian Siyasah Syar'iyyah, literasi konstitusi, maupun inisiatif proyek digital mahasiswa. Anda dapat menghubungi saya melalui kanal profesional, Google Workspace, maupun WhatsApp berikut.",
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      emailPrefix: 'Email',
      googleMeetLabel: 'Google Meet · Jadwalkan Pertemuan',
      googleMeetShortLabel: 'Google Meet',
      googleMeetTitle: PROFILE_INFO.links.googleWorkspace.defaultMeetTitle,
      googleMeetDetails: PROFILE_INFO.links.googleWorkspace.defaultMeetDetails,
      googleChatTitle: 'Google Chat',
      copyChatAriaLabel: 'Salin alamat Google Chat',
      copyLabel: 'Salin',
      copiedLabel: 'Tersalin',
      openChatLabel: 'Buka Chat',
      whatsappPrefix: 'WhatsApp',
      whatsappPretext: PROFILE_INFO.links.whatsapp.defaultPretext,
      copyright:
        '© 2026 Shafwan Makarim. Mahasiswa Hukum Tata Negara, UIN Maulana Malik Ibrahim Malang.',
      facultyNote: "Fakultas Syariah · Siyasah Syar'iyyah",
    },
    whatsappWidget: {
      openAriaLabel: 'Hubungi via WhatsApp',
      closeAriaLabel: 'Tutup widget WhatsApp',
      triggerLabel: 'WhatsApp',
      pretextLabel: 'Pesan Pembuka (Pretext)',
      resetLabel: 'Reset Salam',
      placeholder: 'Tulis salam dan keperluan Anda...',
      sendCta: 'Kirim Pesan via WhatsApp',
      defaultPretext: PROFILE_INFO.links.whatsapp.defaultPretext,
    },
    pwa: {
      installApp: 'Pasang Aplikasi',
      installIos: 'Pasang di iOS',
      iosModalTitle: 'Pasang di iPhone / iPad',
      iosCloseAriaLabel: 'Tutup panduan pasang aplikasi',
      iosStep1Prefix: 'Ketuk tombol ',
      iosStep1Strong: 'Bagikan (Share)',
      iosStep1Suffix: ' pada bilah Safari.',
      iosStep2Prefix: 'Gulir ke bawah lalu pilih ',
      iosStep2Strong: 'Tambahkan ke Layar Utama (Add to Home Screen)',
      iosUnderstood: 'Mengerti',
    },
    offline: {
      bannerText: 'Mode Luring · Menampilkan salinan tersimpan',
    },
  },

  en: {
    documentTitle: 'Shafwan Makarim — Constitutional Law Academic Portfolio',
    brandName: 'Shafwan Makarim',
    monogram: 'SM',
    nav: {
      mainAriaLabel: 'Primary navigation',
      mobileAriaLabel: 'Mobile navigation',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageGroupLabel: 'Select language',
      switchToDarkLabel: 'Switch to dark mode',
      switchToLightLabel: 'Switch to light mode',
      connectCta: 'Connect',
      connectLinkedIn: 'Connect on LinkedIn',
      githubProfile: 'GitHub Profile',
      linkedinAriaLabel: 'Shafwan Makarim LinkedIn Profile',
      githubAriaLabel: 'Shafwan Makarim GitHub Profile',
      items: [
        { href: '#tentang', label: 'About' },
        { href: '#minat-kajian', label: 'Interests' },
        { href: '#sertifikasi', label: 'Certification' },
        { href: '#catatan-hukum', label: 'Legal Notes' },
        { href: '#kontak', label: 'Contact' },
      ],
    },
    hero: {
      shortKicker: 'Constitutional Law Student · Faculty of Sharia, UIN Malang',
      fullName: 'Shafwan Makarim',
      summary:
        'Building an academic foundation in Constitutional Law, Siyasah Syar\'iyyah (Islamic Political Thought), and Indonesian constitutionalism while exploring digital technology and artificial intelligence in modern legal research and scholarly writing.',
      linkedinCta: 'Connect on LinkedIn',
      githubCta: 'GitHub Profile',
      videoTitle: 'Shafwan Makarim portfolio greeting video',
      replayCta: 'Replay',
      muteLabel: 'Mute audio',
      unmuteLabel: 'Enable audio',
      tapForSoundCta: 'Tap for Sound',
      videoFallbackHint: 'Academic Portrait of Shafwan Makarim',
      captionLeft: 'Academic Greeting Video',
      captionRight: 'UIN Malang',
      stats: {
        statusLabel: 'Academic Status',
        statusValue: 'Active Undergraduate Student',
        programLabel: 'Study Program',
        programValue: 'Constitutional Law (Siyasah Syar\'iyyah)',
        facultyLabel: 'Faculty & University',
        facultyValue: 'Faculty of Sharia · UIN Malang',
        certLabel: 'Digital Credential',
        certValue: 'Google for Education Verified',
      },
    },
    about: {
      kicker: 'About Me',
      heading: 'Building an Intellectual Archive from the First Semester',
      paragraphs: [
        'As an undergraduate student at the Faculty of Sharia, State Islamic University (UIN) Maulana Malik Ibrahim Malang, I view this portfolio not merely as a showcase of achievements, but as a living archive of my intellectual journey starting from my very first semester in legal studies.',
        'My primary scholarly interest lies at the intersection of Indonesian positive law, constitutional theory, and Islamic political thought (Siyasah Syar\'iyyah). Understanding how constitutional norms articulate justice while restraining state power demands disciplined reading, analytical rigor, and openness to cross-traditional dialogue.',
        'Alongside normative and historical legal inquiry, I am deeply committed to advancing modern technological literacy. Structuring lecture notes systematically, maintaining open digital repositories, and practicing ethical use of artificial intelligence are central to preparing for contemporary legal scholarship and practice.',
      ],
      dossierTitle: 'Academic Profile Dossier',
      dossierSubtitle: 'Summary of academic identity and scholarly focus.',
      fields: {
        fullNameLabel: 'Full Name',
        fullNameValue: 'Shafwan Makarim',
        universityLabel: 'University',
        universityValue: 'State Islamic University (UIN) Maulana Malik Ibrahim Malang',
        facultyProgramLabel: 'Faculty & Major',
        facultyProgramValue: 'Faculty of Sharia · Constitutional Law (Siyasah Syar\'iyyah)',
        studyStageLabel: 'Study Stage',
        studyStageValue: 'Semester 1 (Cohort 2026)',
      },
      quote:
        '“A resilient scholarly foundation grows from faithful engagement with primary sources, methodological integrity, and the courage to converse with one’s own era.”',
    },
    interests: {
      kicker: 'Research Interests & Development',
      heading: 'Three Pillars of Academic Focus',
      description:
        'A map of legal and technological fields guiding my coursework, literature reviews, and undergraduate research initiatives.',
      items: [
        {
          number: '01',
          id: 'constitutional',
          title: 'Constitutional Law & State Institutions',
          subtitle: 'Governance Systems & Constitutionalism',
          description:
            'Studying foundational constitutional theory, separation of powers (trias politica), inter-institutional relations, and the dynamics of constitutional enforcement within the Republic of Indonesia.',
          focusKeywords: ['Constitutional Theory', '1945 Constitution', 'Checks & Balances'],
        },
        {
          number: '02',
          id: 'siyasah',
          title: 'Siyasah Syar\'iyyah',
          subtitle: 'Islamic Governance & Political Jurisprudence',
          description:
            'Examining principles of governance, political legitimacy, social justice, and public policy formulation in classical and contemporary fiqh siyasah in dialogue with the modern nation-state.',
          focusKeywords: ['Siyasah Dusturiyyah', 'Maqasid al-Shariah', 'Public Ethics'],
        },
        {
          number: '03',
          id: 'legal-tech',
          title: 'Digital Literacy & Legal Tech',
          subtitle: 'Academic Research & Open Repositories',
          description:
            'Integrating modern productivity tools, structured GitHub reference archives, and responsible artificial intelligence workflows to support legal literature mapping and scholarly writing.',
          focusKeywords: ['Digital Legal Research', 'Ethical AI', 'Open Documentation'],
        },
      ],
    },
    certification: {
      kicker: 'Official Certification & Licensing',
      heading: 'Verified Digital Credential',
      badgeText: 'Officially Verified · Google for Education',
      certificateTitle: CREDENTIAL_INFO.certificateTitle,
      description:
        'Official certification validating proficiency across the Google for Education digital ecosystem and the ethical, structured application of artificial intelligence to support academic research productivity.',
      issuerLabel: 'Issuing Authority',
      issuerValue: CREDENTIAL_INFO.issuer,
      credentialIdLabel: 'Credential ID',
      copyIdLabel: 'Copy ID',
      copyIdAriaLabel: 'Copy Credential ID',
      copiedLabel: 'Copied',
      verifyCta: 'Verify Original Credential',
      verifyHint: 'Public verification link hosted via Accredible',
    },
    notesSection: {
      kicker: 'Lecture Notes, Essays & Campus Activities',
      heading: 'Academic Notes & Campus Involvement',
      description:
        'A progressive archive documenting student organization participation and reflective legal essays from the start of undergraduate study.',
      filterGroupAriaLabel: 'Filter legal notes by category',
      categories: [
        { key: 'all', label: 'All' },
        { key: 'constitutional', label: 'Constitutional Law' },
        { key: 'siyasah', label: 'Siyasah Syar\'iyyah' },
        { key: 'intro-law', label: 'Introduction to Law' },
      ],
      activitiesHeading: 'Activities & Organizations',
      activities: [
        {
          id: 'hmps-htn',
          organization: 'Constitutional Law Student Association (HMPS HTN)',
          role: 'Junior Member / Scholarly Division Exploration',
          period: 'Semester 1 · 2026',
          institution: 'Faculty of Sharia, UIN Malang',
          summary:
            'Actively participating in departmental student forums, constitutional scholarship orientations, and legal literacy initiatives across the Faculty of Sharia.',
          statusLabel: 'Initial Draft · Ready to Update',
        },
        {
          id: 'debat-konstitusi',
          organization: 'Legal Studies & Constitutional Debate Society',
          role: 'Study Forum & Foundational Research Participant',
          period: 'Semester 1 · 2026',
          institution: 'Faculty of Sharia, UIN Malang',
          summary:
            'Developing juridical argumentation, step-by-step analysis of Constitutional Court rulings, and academic essay writing in constitutional law.',
          statusLabel: 'Active Participation Goal',
        },
      ],
      notesHeading: 'Legal Notes & Book Reviews',
      emptyState: 'No notes found in this category yet.',
      draftLabel: 'Student Reflection Draft',
      readNoteCta: 'Read Note',
      readNoteAriaPrefix: 'Read note',
      notes: [
        {
          id: 'refleksi-pih',
          categoryKey: 'intro-law',
          categoryLabel: 'Introduction to Law',
          title: 'Reflections on Jurisprudence: Seeking Justice Beneath Legal Norms',
          date: 'October 2026',
          readTimeMinutes: 4,
          excerpt:
            'Opening lecture notes on how legal rules sustain social order while distinguishing formal legality from substantive justice.',
          content: [
            'During the opening weeks of Introduction to Legal Science at the Faculty of Sharia, the most fundamental question was not merely which statutory articles apply, but why human societies require law as an instrument of order.',
            'Engaging with classical legal goals—legal certainty, utility, and justice—helped me see that law never operates in a vacuum. It continuously interacts with communal moral values, state power structures, and civic ethics.',
            'As a first-semester student, grasping the conceptual tension between rechtsidee (the ideal of law) and written norms provides essential grounding before advancing into specialized Constitutional Law inquiry.',
          ],
          references: [
            'Sudikno Mertokusumo, Mengenal Hukum: Suatu Pengantar.',
            'Satjipto Rahardjo, Ilmu Hukum.',
          ],
          isDraftPlaceholder: true,
        },
        {
          id: 'negara-hukum-siyasah',
          categoryKey: 'siyasah',
          categoryLabel: 'Siyasah Syar\'iyyah',
          title: 'The Rule of Law in Dialogue: Constitutionalism and Siyasah Syar\'iyyah',
          date: 'November 2026',
          readTimeMinutes: 5,
          excerpt:
            'An introductory exploration of where the rule of law under Article 1(3) of the 1945 Constitution converges with trust, consultation, and justice in fiqh siyasah.',
          content: [
            'One distinct privilege of studying Constitutional Law (Siyasah Syar\'iyyah) is reading two major intellectual traditions side by side: modern rule-of-law doctrines (rechtsstaat and rule of law) and Islamic political jurisprudence.',
            'Within Siyasah Dusturiyyah, governing authority is never an absolute ruler’s entitlement; it is a constitutional trust constrained by justice (\'adalah), deliberation (shura), and the safeguarding of public welfare and citizen rights.',
            'This convergence illustrates how constitutional limits on power in Indonesia resonate deeply with the ethical core of Islamic public law, placing law firmly above the subjective will of officeholders.',
          ],
          references: [
            'Jimly Asshiddiqie, Konstitusi dan Konstitusionalisme Indonesia.',
            'Muhammad Iqbal, Fiqh Siyasah: Kontekstualisasi Doktrin Politik Islam.',
          ],
          isDraftPlaceholder: true,
        },
        {
          id: 'ulasan-literasi-ai-hukum',
          categoryKey: 'constitutional',
          categoryLabel: 'Constitutional Law',
          title: 'Organizing Legal Research Archives in the AI Era: Methodological Notes',
          date: 'December 2026',
          readTimeMinutes: 4,
          excerpt:
            'Brief reflections on how early-stage law students can adopt AI tools and digital repositories without compromising primary source verification.',
          content: [
            'Advances in generative artificial intelligence open meaningful opportunities for law students to synthesize literature, map argument structures, and index lecture notes systematically.',
            'Yet in legal scholarship, the authority of primary sources—constitutional texts, statutes, and judicial rulings—can never be replaced by algorithmic summaries. Every citation and legal rule requires rigorous manual verification.',
            'Combining disciplined legal methodology with structured digital repositories is an academic habit I aim to cultivate from my very first semester.',
          ],
          references: [
            'Academic Writing Guidelines, Faculty of Sharia, UIN Maulana Malik Ibrahim Malang.',
            'Google for Education, Responsible AI Literacy Framework.',
          ],
          isDraftPlaceholder: true,
        },
      ],
    },
    noteModal: {
      closeAriaLabel: 'Close note reader',
      referencesHeading: 'Initial References',
      draftFooter: 'Lecture note draft · Semester 1',
      academicFooter: 'Academic note',
      doneReadingCta: 'Done Reading',
    },
    featuredVideo: {
      kicker: 'Featured Video',
      heading: 'YouTube Showcase & Direct Link',
      description:
        'Watch the featured YouTube video below or open it directly on YouTube before reaching out for academic dialogue or digital collaboration.',
      watchCta: 'Watch on YouTube',
      videoTitle: 'Featured YouTube video — Shafwan Makarim',
      captionLeft: 'YouTube · Direct Link',
    },
    footer: {
      kicker: 'Correspondence & Dialogue',
      heading: 'Open for Scholarly Dialogue and Digital Collaboration',
      description:
        'Let us connect to discuss Constitutional Law, Siyasah Syar\'iyyah studies, constitutional literacy, or student digital initiatives. Reach me directly through professional channels, Google Workspace, or WhatsApp below.',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      emailPrefix: 'Email',
      googleMeetLabel: 'Google Meet · Schedule Meeting',
      googleMeetShortLabel: 'Google Meet',
      googleMeetTitle: 'Academic Discussion — Shafwan Makarim',
      googleMeetDetails:
        'Google Meet invitation with Shafwan Makarim (260203110116@student.uin-malang.ac.id).',
      googleChatTitle: 'Google Chat',
      copyChatAriaLabel: 'Copy Google Chat address',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      openChatLabel: 'Open Chat',
      whatsappPrefix: 'WhatsApp',
      whatsappPretext:
        "Assalamu'alaikum, Shafwan Makarim. I visited your academic portfolio and would like to connect regarding Constitutional Law, Siyasah Syar'iyyah, or digital project collaboration.",
      copyright:
        '© 2026 Shafwan Makarim. Constitutional Law Student, UIN Maulana Malik Ibrahim Malang.',
      facultyNote: 'Faculty of Sharia · Siyasah Syar\'iyyah',
    },
    whatsappWidget: {
      openAriaLabel: 'Contact via WhatsApp',
      closeAriaLabel: 'Close WhatsApp widget',
      triggerLabel: 'WhatsApp',
      pretextLabel: 'Greeting Message (Pretext)',
      resetLabel: 'Reset Greeting',
      placeholder: 'Write your greeting and inquiry...',
      sendCta: 'Send Message via WhatsApp',
      defaultPretext:
        "Assalamu'alaikum, Shafwan Makarim. I visited your academic portfolio and would like to connect regarding Constitutional Law, Siyasah Syar'iyyah, or digital project collaboration.",
    },
    pwa: {
      installApp: 'Install App',
      installIos: 'Install on iOS',
      iosModalTitle: 'Install on iPhone / iPad',
      iosCloseAriaLabel: 'Close installation guide',
      iosStep1Prefix: 'Tap the ',
      iosStep1Strong: 'Share',
      iosStep1Suffix: ' button in the Safari toolbar.',
      iosStep2Prefix: 'Scroll down and choose ',
      iosStep2Strong: 'Add to Home Screen',
      iosUnderstood: 'Got It',
    },
    offline: {
      bannerText: 'Offline Mode · Viewing saved copy',
    },
  },

  ar: {
    documentTitle: 'صفوان مكارم — الملف الأكاديمي للقانون الدستوري والسياسة الشرعية',
    brandName: 'صفوان مكارم',
    monogram: 'SM',
    nav: {
      mainAriaLabel: 'التنقل الرئيسي',
      mobileAriaLabel: 'تنقل الهاتف',
      openMenuLabel: 'فتح قائمة التنقل',
      closeMenuLabel: 'إغلاق قائمة التنقل',
      languageGroupLabel: 'اختر اللغة',
      switchToDarkLabel: 'التبديل إلى الوضع الداكن',
      switchToLightLabel: 'التبديل إلى الوضع الفاتح',
      connectCta: 'تواصل',
      connectLinkedIn: 'تواصل عبر LinkedIn',
      githubProfile: 'ملف GitHub',
      linkedinAriaLabel: 'ملف صفوان مكارم على LinkedIn',
      githubAriaLabel: 'ملف صفوان مكارم على GitHub',
      items: [
        { href: '#tentang', label: 'نبذة عني' },
        { href: '#minat-kajian', label: 'الاهتمامات' },
        { href: '#sertifikasi', label: 'الشهادات' },
        { href: '#catatan-hukum', label: 'المذكرات' },
        { href: '#kontak', label: 'التواصل' },
      ],
    },
    hero: {
      shortKicker: 'طالب القانون الدستوري · كلية الشريعة، جامعة مالانج الإسلامية الحكومية',
      fullName: 'صفوان مكارم',
      summary:
        'أبني أساساً علمياً رصيناً في القانون الدستوري والسياسة الشرعية والدستورية الإندونيسية، مع استكشاف دور التقنية الرقمية والذكاء الاصطناعي في البحث القانوني والكتابة الأكاديمية المعاصرة.',
      linkedinCta: 'تواصل عبر LinkedIn',
      githubCta: 'ملف GitHub',
      videoTitle: 'فيديو الترحيب الأكاديمي لصفوان مكارم',
      replayCta: 'إعادة التشغيل',
      muteLabel: 'كتم الصوت',
      unmuteLabel: 'تشغيل الصوت',
      tapForSoundCta: 'تشغيل الصوت',
      videoFallbackHint: 'صورة أكاديمية لصفوان مكارم',
      captionLeft: 'فيديو ترحيبي أكاديمي',
      captionRight: 'جامعة مالانج الإسلامية',
      stats: {
        statusLabel: 'الحالة الأكاديمية',
        statusValue: 'طالب جامعي نشط',
        programLabel: 'التخصص الدراسي',
        programValue: 'القانون الدستوري (السياسة الشرعية)',
        facultyLabel: 'الكلية والجامعة',
        facultyValue: 'كلية الشريعة · جامعة مالانج الإسلامية',
        certLabel: 'الاعتماد الرقمي',
        certValue: 'شهادة Google for Education الموثقة',
      },
    },
    about: {
      kicker: 'نبذة عني',
      heading: 'تأسيس أرشيف فكري منذ الفصل الدراسي الأول',
      paragraphs: [
        'بوصفي طالباً في كلية الشريعة بجامعة مولانا مالك إبراهيم الإسلامية الحكومية في مالانج، أنظر إلى هذا الملف بوصفه مساحة لتوثيق المسيرة الفكرية والعلمية منذ الفصل الدراسي الأول في دراسة القانون، وليس مجرد سجل للإنجازات.',
        'يتركز اهتمامي العلمي الرئيسي عند نقطة الالتقاء بين القانون الوضعي الإندونيسي، والنظرية الدستورية، وتراث الفكر السياسي الإسلامي (السياسة الشرعية). إن إدراك كيفية صياغة القواعد الدستورية للعدالة وتقييد سلطة الدولة يتطلب دأباً في القراءة ودقة في التحليل وانفتاحاً على الحوار بين التقاليد المعرفية.',
        'وإلى جانب الدراسات القانونية المعيارية والتاريخية، أولي عناية خاصة بتعزيز الثقافة التقنية الحديثة. فترتيب مذكرات المحاضرات بصورة منهجية، وبناء المستودعات الرقمية، وفهم التوظيف الأخلاقي للذكاء الاصطناعي، كلها ركائز أساسية للاستعداد لممارسة القانون والبحث العلمي المعاصر.',
      ],
      dossierTitle: 'بطاقة الملف الأكاديمي',
      dossierSubtitle: 'ملخص الهوية الدراسية ومسار التطوير العلمي.',
      fields: {
        fullNameLabel: 'الاسم الكامل',
        fullNameValue: 'صفوان مكارم',
        universityLabel: 'الجامعة',
        universityValue: 'جامعة مولانا مالك إبراهيم الإسلامية الحكومية مالانج',
        facultyProgramLabel: 'الكلية والقسم',
        facultyProgramValue: 'كلية الشريعة · القانون الدستوري (السياسة الشرعية)',
        studyStageLabel: 'المرحلة الدراسية',
        studyStageValue: 'الفصل الدراسي الأول (دفعة 2026)',
      },
      quote:
        '«ينشأ الأساس العلمي المتين من الوفاء بقراءة المصادر الأولية، والأمانة المنهجية، والجرأة على محاورة العصر.»',
    },
    interests: {
      kicker: 'الاهتمامات البحثية والتطوير الذاتي',
      heading: 'ثلاث ركائز للتركيز العلمي',
      description:
        'خريطة الاهتمامات البحثية التي توجه مسار التعلم ومراجعة المصادر واستكشاف المشاريع الأكاديمية خلال مرحلة البكالوريوس.',
      items: [
        {
          number: '01',
          id: 'constitutional',
          title: 'القانون الدستوري ونظم الحكم',
          subtitle: 'أنظمة الحكم ومؤسسات الدولة',
          description:
            'دراسة أسس النظرية الدستورية، ومبدأ الفصل بين السلطات، والعلاقات بين مؤسسات الدولة، وديناميكيات إنفاذ الدستورية في النظام الدستوري لجمهورية إندونيسيا.',
          focusKeywords: ['النظرية الدستورية', 'دستور 1945', 'الرقابة والتوازن'],
        },
        {
          number: '02',
          id: 'siyasah',
          title: 'السياسة الشرعية',
          subtitle: 'الحوكمة والفكر السياسي الإسلامي',
          description:
            'بحث مبادئ الحكم الرشيد، وشرعية السلطة، والعدالة الاجتماعية، وصياغة السياسات العامة في تراث الفقه السياسي الإسلامي في حواره مع الدولة القومية الحديثة.',
          focusKeywords: ['السياسة الدستورية', 'مقاصد الشريعة', 'الأخلاق العامة'],
        },
        {
          number: '03',
          id: 'legal-tech',
          title: 'الثقافة الرقمية والتقنية القانونية',
          subtitle: 'البحث الأكاديمي والمستودعات المفتوحة',
          description:
            'دمج الأدوات التقنية الحديثة، وإدارة أرشيف المراجع الرقمية عبر GitHub، وتوظيف الذكاء الاصطناعي بمسؤولية لدعم استكشاف المصادر والكتابة الأكاديمية.',
          focusKeywords: ['البحث القانوني الرقمي', 'الذكاء الاصطناعي الأخلاقي', 'التوثيق المفتوح'],
        },
      ],
    },
    certification: {
      kicker: 'الشهادات والتراخيص الرسمية',
      heading: 'شهادة رقمية موثقة',
      badgeText: 'موثقة رسمياً · Google for Education',
      certificateTitle: CREDENTIAL_INFO.certificateTitle,
      description:
        'شهادة رسمية تثبت إتقان أدوات المنظومة الرقمية لـ Google for Education، والتوظيف الأخلاقي والمنهجي لتقنيات الذكاء الاصطناعي في دعم إنتاجية البحث الأكاديمي.',
      issuerLabel: 'الجهة المانحة',
      issuerValue: CREDENTIAL_INFO.issuer,
      credentialIdLabel: 'معرّف الشهادة',
      copyIdLabel: 'نسخ المعرّف',
      copyIdAriaLabel: 'نسخ معرّف الشهادة',
      copiedLabel: 'تم النسخ',
      verifyCta: 'التحقق من الشهادة الأصلية',
      verifyHint: 'رابط تحقق عام عبر منصة Accredible',
    },
    notesSection: {
      kicker: 'مذكرات الدراسة والمقالات والأنشطة الجامعية',
      heading: 'توثيق الدراسة والمشاركة الطلابية',
      description:
        'مساحة أرشيفية متدرجة لتوثيق المشاركة في المنظمات الطلابية وتأملات القراءات القانونية منذ بداية الدراسة الجامعية.',
      filterGroupAriaLabel: 'تصفية المذكرات القانونية حسب التصنيف',
      categories: [
        { key: 'all', label: 'الكل' },
        { key: 'constitutional', label: 'القانون الدستوري' },
        { key: 'siyasah', label: 'السياسة الشرعية' },
        { key: 'intro-law', label: 'مدخل إلى علم القانون' },
      ],
      activitiesHeading: 'الأنشطة والمنظمات الطلابية',
      activities: [
        {
          id: 'hmps-htn',
          organization: 'جمعية طلاب قسم القانون الدستوري (HMPS HTN)',
          role: 'عضو مبتدئ / استكشاف القسم العلمي',
          period: 'الفصل الدراسي الأول · 2026',
          institution: 'كلية الشريعة، جامعة مالانج الإسلامية',
          summary:
            'المشاركة الفاعلة في المنتديات النقاشية لطلاب القسم، واللقاءات التعريفية بالعلوم الدستورية، وتعزيز ثقافة القراءة القانونية داخل كلية الشريعة.',
          statusLabel: 'مسودة أولية · جاهزة للتحديث',
        },
        {
          id: 'debat-konstitusi',
          organization: 'نادي الدراسات القانونية والمناظرات الدستورية',
          role: 'مشارك في حلقات النقاش والبحث الأساسي',
          period: 'الفصل الدراسي الأول · 2026',
          institution: 'كلية الشريعة، جامعة مالانج الإسلامية',
          summary:
            'تنمية مهارات الحجاج القانوني، والتحليل التدريجي لأحكام المحكمة الدستورية، وأساليب كتابة المقالات العلمية في القانون الدستوري.',
          statusLabel: 'هدف المشاركة الفاعلة',
        },
      ],
      notesHeading: 'المذكرات القانونية ومراجعات الكتب',
      emptyState: 'لا توجد مذكرات في هذا التصنيف حالياً.',
      draftLabel: 'مسودة تأمل طلابي',
      readNoteCta: 'اقرأ المذكرة',
      readNoteAriaPrefix: 'اقرأ المذكرة',
      notes: [
        {
          id: 'refleksi-pih',
          categoryKey: 'intro-law',
          categoryLabel: 'مدخل إلى علم القانون',
          title: 'تأملات في مدخل علم القانون: البحث عن معنى العدالة خلف القاعدة القانونية',
          date: 'أكتوبر 2026',
          readTimeMinutes: 4,
          excerpt:
            'مذكرات المحاضرة الأولى حول كيفية عمل القواعد القانونية لحفظ النظام الاجتماعي والتمييز بين الشرعية الشكلية والعدالة الموضوعية.',
          content: [
            'في الأسابيع الأولى من دراسة مادة المدخل إلى علم القانون في كلية الشريعة، لم يكن السؤال الجوهري مقتصراً على المواد القانونية السارية، بل امتد إلى لماذا يحتاج الإنسان إلى القانون بوصفه أداة للنظام الاجتماعي.',
            'من خلال قراءة النظريات الكلاسيكية حول غايات القانون — اليقين القانوني، والمنفعة، والعدالة — أدركت أن القانون لا يعيش في فراغ، بل يتفاعل باستمرار مع القيم الأخلاقية للمجتمع وبنية السلطة ووعي المواطنين.',
            'وبوصفي طالباً في الفصل الأول، يمثل فهم العلاقة المفاهيمية بين فكرة القانون العليا والقاعدة المكتوبة ركيزة أساسية قبل التعمق في مباحث القانون الدستوري المتخصصة.',
          ],
          references: [
            'Sudikno Mertokusumo, Mengenal Hukum: Suatu Pengantar.',
            'Satjipto Rahardjo, Ilmu Hukum.',
          ],
          isDraftPlaceholder: true,
        },
        {
          id: 'negara-hukum-siyasah',
          categoryKey: 'siyasah',
          categoryLabel: 'السياسة الشرعية',
          title: 'مفهوم دولة القانون في الحوار بين الدستورية والسياسة الشرعية',
          date: 'نوفمبر 2026',
          readTimeMinutes: 5,
          excerpt:
            'استكشاف أولي لنقاط الالتقاء بين مبدأ سيادة القانون في دستور 1945 ومبادئ الأمانة والشورى والعدالة في الفقه السياسي الإسلامي.',
          content: [
            'من أبرز مزايا الدراسة في قسم القانون الدستوري (السياسة الشرعية) ضرورة قراءة تقليدين معرفيين بتوازن: عقيدة دولة القانون الحديثة وتراث الفكر السياسي الإسلامي.',
            'في مبحث السياسة الدستورية، ليست سلطة الحكم حقاً مطلقاً للحاكم، بل هي أمانة دستورية مقيدة بمبادئ العدالة والشورى وحماية الحقوق الأساسية للمواطنين تحقيقاً للمصلحة العامة.',
            'يكشف هذا الالتقاء أن فكرة تقييد السلطة في الدستورية الإندونيسية تتناغم بعمق مع الروح الأخلاقية للقانون العام الإسلامي، حيث يعلو القانون فوق الإرادة الفردية لصاحب السلطة.',
          ],
          references: [
            'Jimly Asshiddiqie, Konstitusi dan Konstitusionalisme Indonesia.',
            'Muhammad Iqbal, Fiqh Siyasah: Kontekstualisasi Doktrin Politik Islam.',
          ],
          isDraftPlaceholder: true,
        },
        {
          id: 'ulasan-literasi-ai-hukum',
          categoryKey: 'constitutional',
          categoryLabel: 'القانون الدستوري',
          title: 'تنظيم أرشيف البحث القانوني في عصر الذكاء الاصطناعي: ملاحظات منهجية',
          date: 'ديسمبر 2026',
          readTimeMinutes: 4,
          excerpt:
            'مراجعة موجزة حول كيفية استفادة طالب القانون المبتدئ من أدوات الذكاء الاصطناعي والمستودعات الرقمية دون التفريط في التحقق من المصادر الأولية.',
          content: [
            'تفتح تطورات الذكاء الاصطناعي التوليدي آفاقاً واسعة أمام طلاب القانون في تلخيص الأدبيات، ورسم خرائط الحجج، وفهرسة مذكرات المحاضرات بصورة أكثر تنظيماً.',
            'غير أنه في علم القانون لا يمكن أن تحل الملخصات الخوارزمية محل حجية المصادر الأولية مثل نصوص الدستور والتشريعات والأحكام القضائية، إذ يتطلب كل اقتباس وقاعدة تحققاً يدوياً دقيقاً.',
            'إن الجمع بين الانضباط المنهجي القانوني والتوثيق المنظم عبر المستودعات الرقمية يمثل عادة أكاديمية أحرص على ترسيخها منذ الفصل الدراسي الأول.',
          ],
          references: [
            'دليل كتابة البحث العلمي، كلية الشريعة، جامعة مولانا مالك إبراهيم الإسلامية الحكومية مالانج.',
            'Google for Education, Responsible AI Literacy Framework.',
          ],
          isDraftPlaceholder: true,
        },
      ],
    },
    noteModal: {
      closeAriaLabel: 'إغلاق نافذة القراءة',
      referencesHeading: 'قائمة المراجع الأولية',
      draftFooter: 'مسودة مذكرة دراسية · الفصل الأول',
      academicFooter: 'مذكرة أكاديمية',
      doneReadingCta: 'إتمام القراءة',
    },
    featuredVideo: {
      kicker: 'فيديو مختار',
      heading: 'عرض مرئي ورابط YouTube',
      description:
        'شاهد الفيديو المختار عبر رابط YouTube أدناه قبل التواصل للحوار الأكاديمي أو التعاون في المبادرات الرقمية.',
      watchCta: 'المشاهدة على YouTube',
      videoTitle: 'فيديو مختار على YouTube — صفوان مكارم',
      captionLeft: 'YouTube · رابط مباشر',
    },
    footer: {
      kicker: 'المراسلات والحوار العلمي',
      heading: 'منفتح على الحوار الأكاديمي والتعاون الرقمي',
      description:
        'يسعدني التواصل والنقاش حول القانون الدستوري، ودراسات السياسة الشرعية، والثقافة الدستورية، والمبادرات الرقمية الطلابية عبر القنوات المهنية أو Google Workspace أو واتساب أدناه.',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      emailPrefix: 'البريد',
      googleMeetLabel: 'Google Meet · جدولة اجتماع',
      googleMeetShortLabel: 'Google Meet',
      googleMeetTitle: 'نقاش أكاديمي — صفوان مكارم',
      googleMeetDetails:
        'دعوة لقاء مرئي عبر Google Meet مع صفوان مكارم (260203110116@student.uin-malang.ac.id).',
      googleChatTitle: 'Google Chat',
      copyChatAriaLabel: 'نسخ عنوان Google Chat',
      copyLabel: 'نسخ',
      copiedLabel: 'تم النسخ',
      openChatLabel: 'فتح المحادثة',
      whatsappPrefix: 'واتساب',
      whatsappPretext:
        'السلام عليكم ورحمة الله وبركاته، الأخ صفوان مكارم. اطّلعت على ملفك الأكاديمي وأود التواصل معك بخصوص القانون الدستوري أو دراسات السياسة الشرعية أو التعاون الرقمي.',
      copyright:
        '© 2026 صفوان مكارم. طالب القانون الدستوري، جامعة مولانا مالك إبراهيم الإسلامية الحكومية مالانج.',
      facultyNote: 'كلية الشريعة · السياسة الشرعية',
    },
    whatsappWidget: {
      openAriaLabel: 'التواصل عبر واتساب',
      closeAriaLabel: 'إغلاق نافذة واتساب',
      triggerLabel: 'واتساب',
      pretextLabel: 'رسالة الترحيب الافتراضية',
      resetLabel: 'إعادة ضبط التحية',
      placeholder: 'اكتب تحيتك وموضوع رسالتك...',
      sendCta: 'إرسال الرسالة عبر واتساب',
      defaultPretext:
        'السلام عليكم ورحمة الله وبركاته، الأخ صفوان مكارم. اطّلعت على ملفك الأكاديمي وأود التواصل معك بخصوص القانون الدستوري أو دراسات السياسة الشرعية أو التعاون الرقمي.',
    },
    pwa: {
      installApp: 'تثبيت التطبيق',
      installIos: 'التثبيت على iOS',
      iosModalTitle: 'التثبيت على iPhone / iPad',
      iosCloseAriaLabel: 'إغلاق دليل التثبيت',
      iosStep1Prefix: 'اضغط على زر ',
      iosStep1Strong: 'مشاركة (Share)',
      iosStep1Suffix: ' في شريط Safari.',
      iosStep2Prefix: 'مرّر للأسفل ثم اختر ',
      iosStep2Strong: 'إضافة إلى الشاشة الرئيسية (Add to Home Screen)',
      iosUnderstood: 'حسناً، فهمت',
    },
    offline: {
      bannerText: 'وضع عدم الاتصال · عرض النسخة المحفوظة',
    },
  },
};
