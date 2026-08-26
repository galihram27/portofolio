/**
 * ============================================================================
 *  PUSAT DATA PORTOFOLIO
 * ============================================================================
 *  Semua konten website ada di file ini. Untuk memperbarui portofolio,
 *  cukup edit nilai-nilai di bawah, tidak perlu menyentuh file komponen.
 *
 *  DUA BAHASA
 *  Teks yang perlu diterjemahkan ditulis sebagai objek { id: '...', en: '...' }
 *  Contoh:  description: { id: 'Halo', en: 'Hello' }
 *  Data yang sama di kedua bahasa (nama, link, nama teknologi) cukup ditulis
 *  sekali sebagai string biasa.
 * ============================================================================
 */

/* -------------------------------------------------------------------------
 *  1. IDENTITAS & KONTAK (TODO: ganti dengan data asli kamu)
 * ------------------------------------------------------------------------- */
export const profile = {
  name: 'Galih Ramadhan',
  tagline: 'Informatics Student | Web Development & Backend Enthusiast',

  intro: {
    id: 'Saya membangun aplikasi web full stack, dari perancangan basis data hingga antarmuka pengguna. Saat ini sedang mencari kesempatan magang di bidang Web Development untuk mengasah kemampuan teknis di lingkungan kerja profesional.',
    en: 'I build full stack web applications, from database design through to the user interface. I am currently looking for an internship in Web Development to sharpen my technical skills in a professional environment.',
  },

  // Path file CV. Taruh file-nya di folder /public, lalu sesuaikan nama di bawah.
  // Contoh: public/CV-Galih-Ramadhan.pdf  ->  '/CV-Galih-Ramadhan.pdf'
  cvUrl: '/CV-Galih-Ramadhan.pdf',

  // FOTO PROFIL (tampil di Hero).
  // Taruh fotonya di: public/profile.jpg: disarankan rasio 1:1 (persegi),
  // minimal 600x600px, format .jpg / .png / .webp.
  // Selama file belum ada, otomatis tampil kotak placeholder.
  // Kosongkan ('') kalau tidak ingin menampilkan foto sama sekali.
  photo: '/profile.jpg',

  photoAlt: {
    id: 'Foto profil Galih Ramadhan',
    en: 'Profile photo of Galih Ramadhan',
  },

  // TITIK FOKUS FOTO (horizontal vertikal).
  // Foto potret dipotong agar pas di bingkai lingkaran. Nilai vertikal kecil
  // menahan bagian ATAS foto (kepala aman, bagian bawah yang terpotong),
  // nilai besar sebaliknya. '50% 50%' = potong rata atas-bawah.
  // Naik-turunkan angka kedua kalau posisi wajah belum pas.
  photoPosition: '50% 20%',
}

export const contact = {
  email: 'galihramadhan5678@gmail.com',
  // Kosongkan string di bawah ('') kalau tidak ingin menampilkan nomor HP.
  phone: '+62 813-7398-5569', // TODO: ganti dengan nomor asli / kosongkan

  location: {
    id: 'Depok, Jawa Barat, Indonesia',
    en: 'Depok, West Java, Indonesia',
  },

  github: 'https://github.com/galihram27',
  linkedin: 'https://www.linkedin.com/in/galih-ramadhan-b5a0553aa/',
}

/* -------------------------------------------------------------------------
 *  2. TENTANG SAYA
 * ------------------------------------------------------------------------- */
export const about = {
  paragraphs: {
    id: [
      'Mahasiswa S1 Informatika di Universitas Gunadarma, saat ini semester 7 dengan IPK 3.87. Minat utama saya ada di web development, khususnya sisi backend dan pengembangan full stack.',
      'Saya terbiasa membangun aplikasi secara menyeluruh, mulai dari perancangan basis data, membangun RESTful API, sampai merapikan antarmuka pengguna agar nyaman dipakai di berbagai ukuran layar. Saya senang belajar mendalam sampai paham cara kerja sesuatu, dan menyelesaikan masalah secara sistematis alih-alih menebak-nebak.',
      'Tujuan saya saat ini sederhana: mendapatkan kesempatan magang untuk mengasah kemampuan teknis dan belajar langsung dari praktik terbaik di lingkungan kerja profesional.',
    ],
    en: [
      'An Informatics undergraduate at Universitas Gunadarma, currently in my seventh semester with a 3.87 GPA. My main interest is web development, particularly backend and full stack work.',
      'I am used to building applications end to end, from designing the database and building RESTful APIs to refining the user interface so it works comfortably across screen sizes. I enjoy digging deep until I understand how something actually works, and I approach problems methodically rather than by guesswork.',
      'My goal right now is straightforward: to secure an internship where I can sharpen my technical skills and learn directly from professional practice.',
    ],
  },

  // Sorotan singkat yang ditampilkan sebagai kartu kecil di section About.
  highlights: [
    {
      label: { id: 'Universitas', en: 'University' },
      value: 'Universitas Gunadarma',
    },
    {
      label: { id: 'Program Studi', en: 'Major' },
      value: { id: 'S1 Informatika', en: 'BSc Informatics' },
    },
    {
      label: { id: 'Semester', en: 'Semester' },
      value: { id: 'Semester 7', en: '7th Semester' },
    },
    {
      label: { id: 'IPK', en: 'GPA' },
      value: '3.87 / 4.00',
    },
  ],
}

/* -------------------------------------------------------------------------
 *  3. SKILLS: tambah / hapus item bebas, layout menyesuaikan otomatis
 * ------------------------------------------------------------------------- */
export const skills = [
  {
    title: 'Technical Skills',
    description: {
      id: 'Bahasa, framework, dan teknologi yang saya pakai sehari-hari.',
      en: 'Languages, frameworks, and technologies I work with day to day.',
    },
    icon: 'code',
    // Nama teknologi sama di kedua bahasa, jadi cukup satu daftar.
    items: [
      'JavaScript',
      'TypeScript',
      'Vue.js',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'RESTful API',
    ],
  },
  {
    title: 'Tools',
    description: {
      id: 'Perkakas yang menemani proses pengembangan dan deployment.',
      en: 'Tools that support my development and deployment workflow.',
    },
    icon: 'wrench',
    items: {
      id: ['Git & GitHub', 'VS Code', 'Postman', 'Vercel', 'Render', 'Figma (dasar)'],
      en: ['Git & GitHub', 'VS Code', 'Postman', 'Vercel', 'Render', 'Figma (basic)'],
    },
  },
  {
    title: 'Soft Skills',
    description: {
      id: 'Cara saya bekerja bersama tim dan mengelola pekerjaan.',
      en: 'How I work with a team and manage my workload.',
    },
    icon: 'users',
    items: {
      id: [
        'Komunikasi',
        'Kerja tim',
        'Manajemen waktu',
        'Pemecahan masalah',
        'Kemauan belajar mandiri',
      ],
      en: [
        'Communication',
        'Teamwork',
        'Time management',
        'Problem solving',
        'Self-directed learning',
      ],
    },
  },
]

/* -------------------------------------------------------------------------
 *  4. PROJECTS
 * -------------------------------------------------------------------------
 *  Struktur tiap project:
 *    title       : judul project (sama di kedua bahasa)
 *    subtitle    : label singkat (mis. "Full Stack Web App")
 *    description : deskripsi 1-2 kalimat, { id, en }
 *    image       : screenshot halaman utama project.
 *                  Taruh file di folder public/projects/, lalu tulis path-nya
 *                  di sini, mis. '/projects/talitas-cake.png'.
 *                  Disarankan rasio 16:9 (mis. 1600x900px), format .png/.jpg/.webp.
 *                  Selama file belum ada -> otomatis tampil kotak placeholder.
 *                  Isi '' kalau project ini tidak ingin pakai gambar.
 *    imageAlt    : teks alternatif screenshot (aksesibilitas)
 *    tech        : array nama teknologi (tampil sebagai badge)
 *    features    : bullet fitur utama, { id: [...], en: [...] }
 *    demo        : URL live demo, isi '' kalau belum ada (tombol otomatis nonaktif)
 *    repo        : URL GitHub repo, isi '' kalau belum ada
 *    featured    : true = kartu tampil lebih besar (2 kolom di desktop)
 *    placeholder : true = kartu diberi penanda "Coming Soon"
 * ------------------------------------------------------------------------- */
export const projects = [
  {
    title: "Sistem Pemesanan Online Talita's Cake & Cupcakes",
    subtitle: 'Full Stack Web Application',
    description: {
      id: 'Aplikasi web full stack untuk pemesanan kue custom secara online pada UMKM, mencakup perancangan basis data, backend API, dan antarmuka pengguna yang responsif.',
      en: 'A full stack web application for ordering custom cakes online at a small business, covering database design, the backend API, and a responsive user interface.',
    },
    image: '/projects/talitacakes.png',
    imageAlt: {
      id: "Screenshot halaman utama Sistem Pemesanan Talita's Cake & Cupcakes",
      en: "Screenshot of the Talita's Cake & Cupcakes ordering system homepage",
    },
    tech: [
      'Vue.js',
      'Pinia',
      'Vue Router',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'Cloudinary',
      'MapTiler / MapLibre',
      'HERE Routing API',
    ],
    features: {
      id: [
        'Enam tipe kustomisasi produk dengan mekanisme price snapshot untuk menjaga konsistensi harga',
        'Checkout dua tahap dan kalkulasi ongkos kirim otomatis (HERE Routing API dengan fallback rumus haversine)',
        'Autentikasi OTP berbasis email serta JWT dengan refresh token dan navigation guard',
        'Dashboard admin untuk manajemen produk, galeri, dan pesanan',
      ],
      en: [
        'Six product customization types with a price snapshot mechanism to keep pricing consistent',
        'Two-step checkout and automatic shipping cost calculation (HERE Routing API with a haversine formula fallback)',
        'Email-based OTP authentication plus JWT with refresh tokens and navigation guards',
        'Admin dashboard for managing products, gallery, and orders',
      ],
    },
    demo: 'https://talita-cakes.vercel.app',
    repo: 'https://github.com/galihram27/talita-cakes',
    featured: true,
    placeholder: false,
  },
]

/* -------------------------------------------------------------------------
 *  5. NAVIGASI: id harus sama dengan id <section> di komponen
 * ------------------------------------------------------------------------- */
export const navLinks = [
  { id: 'home', label: { id: 'Home', en: 'Home' } },
  { id: 'about', label: { id: 'Tentang', en: 'About' } },
  { id: 'skills', label: { id: 'Skills', en: 'Skills' } },
  { id: 'projects', label: { id: 'Projects', en: 'Projects' } },
  { id: 'contact', label: { id: 'Kontak', en: 'Contact' } },
]

/* -------------------------------------------------------------------------
 *  6. TEKS ANTARMUKA
 *  Label tombol, judul section, dan teks bantu. Edit di sini kalau ingin
 *  mengubah kata-katanya tanpa menyentuh file komponen.
 * ------------------------------------------------------------------------- */
export const ui = {
  id: {
    skipToContent: 'Lewati ke konten',
    backToTop: 'Kembali ke atas',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    lightMode: 'Mode terang',
    darkMode: 'Mode gelap',
    switchLanguage: 'Ganti ke Bahasa Inggris',

    viewProjects: 'Lihat Project',
    downloadCv: 'Download CV',

    aboutTitle: 'Tentang Saya',
    educationTitle: 'Pendidikan',

    skillsTitle: 'Skills',
    skillsSubtitle:
      'Teknologi dan kemampuan yang saya gunakan untuk membangun aplikasi web dari sisi backend maupun frontend.',

    projectsTitle: 'Projects',
    projectsSubtitle:
      'Project yang saya kerjakan, dari perancangan basis data, backend API, sampai antarmuka pengguna.',
    liveDemo: 'Live Demo',
    githubRepo: 'GitHub Repo',
    linkUnavailable: 'Link belum tersedia',
    comingSoon: 'Coming Soon',

    contactTitle: 'Hubungi Saya',
    contactSubtitle:
      'Saya sedang mencari kesempatan magang di bidang Web Development. Kalau ada peluang yang cocok atau sekadar ingin berdiskusi, jangan ragu menghubungi saya.',
    contactCtaTitle: 'Tertarik bekerja sama?',
    contactCtaText:
      'Silakan hubungi saya melalui kontak yang tercantum, saya akan merespons secepatnya. Untuk rincian pengalaman dan kemampuan teknis, Anda bisa mengunduh CV saya.',
    labelEmail: 'Email',
    labelPhone: 'Telepon',
    labelLocation: 'Lokasi',
  },

  en: {
    skipToContent: 'Skip to content',
    backToTop: 'Back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    switchLanguage: 'Switch to Indonesian',

    viewProjects: 'View Projects',
    downloadCv: 'Download CV',

    aboutTitle: 'About Me',
    educationTitle: 'Education',

    skillsTitle: 'Skills',
    skillsSubtitle:
      'The technologies and abilities I use to build web applications, on both the backend and the frontend.',

    projectsTitle: 'Projects',
    projectsSubtitle:
      'Projects I have worked on, from database design and backend APIs through to the user interface.',
    liveDemo: 'Live Demo',
    githubRepo: 'GitHub Repo',
    linkUnavailable: 'Link not available yet',
    comingSoon: 'Coming Soon',

    contactTitle: 'Get In Touch',
    contactSubtitle:
      'I am looking for an internship in Web Development. If you have an opportunity that fits, or simply want to talk, feel free to reach out.',
    contactCtaTitle: 'Interested in working together?',
    contactCtaText:
      'Reach me through any of the contacts listed and I will respond as soon as I can. For a detailed look at my experience and technical skills, you can download my CV.',
    labelEmail: 'Email',
    labelPhone: 'Phone',
    labelLocation: 'Location',
  },
}
