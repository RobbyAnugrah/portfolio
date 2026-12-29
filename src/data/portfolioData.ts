export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  year: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend & Data' | 'Tools & Cloud';
  level: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights?: string[];
}

export const TYPING_ROLES = [
  'Junior Developer',
  'Tech Enthusiast',
  'UI/UX Designer',
  'Fullstack Developer',
];

export const STATS = [
  { label: 'Flagship Project', value: 1, suffix: '' },
  { label: 'Certificates Earned', value: 1, suffix: '' },
  { label: 'Tech Stack Mastered', value: 12, suffix: '' },
  { label: 'Semester Saat Ini', value: 5, suffix: '' },
];

export const EDUCATION: TimelineItem[] = [
  {
    period: '2024 — Sekarang (Semester 5)',
    title: 'S1 Teknik Informatika',
    organization: 'Institut Bisnis Dan Informatika Kosgoro 1957',
    description:
      'Berfokus pada Rekayasa Perangkat Lunak, Pengembangan Web Modern, dan Sistem Terdistribusi. Aktif di komunitas riset web dan asisten praktikum, serta terus mendalami UI/UX Design dan Fullstack Development.',
    highlights: ['IP Semester 5: 3,65', 'Asisten Praktikum', 'Komunitas Riset Web'],
  },
  {
    period: 'Masa Jabatan 2025',
    title: 'Ketua Divisi Kemahasiswaan',
    organization: 'BPH Himpunan Mahasiswa Teknik Informatika',
    description:
      'Memimpin koordinasi program kemahasiswaan, menjembatani aspirasi mahasiswa teknik informatika, serta menggerakkan kegiatan kolaboratif di lingkungan kampus.',
    highlights: ['Badan Pengurus Harian', 'Leadership & Event Coordination'],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    period: '2024 — Sekarang',
    title: 'Founder & Fullstack Web Developer',
    organization: 'kitaletsgo.co (Website Usaha)',
    description:
      'Belum memiliki pengalaman kerja formal di perusahaan, namun membangun dan mengembangkan website usaha sendiri kitaletsgo.co secara end-to-end mulai dari perancangan UI/UX hingga implementasi fullstack.',
    highlights: ['Website Usaha Mandiri', 'UI/UX Design & Fullstack Dev'],
  },
  {
    period: 'Saat Ini',
    title: 'UI/UX Designer & Fullstack Developer (Self-Directed)',
    organization: 'Independent Learning & Campus Projects',
    description:
      'Aktif mengasah keahlian perancangan antarmuka pengguna (UI/UX) dan pengembangan aplikasi web fullstack modern melalui proyek mandiri dan kegiatan riset kampus.',
    highlights: ['React & TypeScript', 'UI/UX Prototyping'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kitaletsgo-hero',
    title: 'kitaletsgo.co — Landing Page',
    category: 'Website Usaha • Hero & Branding',
    description:
      'Halaman utama platform rental & perlengkapan outdoor Jakarta dengan identitas visual yang kuat, navigasi katalog, cara sewa, dan keranjang belanja.',
    longDescription:
      'Website usaha kitaletsgo.co yang saya bangun dari nol untuk layanan penyewaan tenda, carrier, alat masak, dan pembelian perlengkapan pendakian. Bagian hero dirancang untuk langsung membangun kepercayaan pelanggan dengan CTA menuju katalog.',
    image: `${import.meta.env.BASE_URL}images/kitaletsgo-1.png`,
    tags: ['UI/UX Design', 'Fullstack', 'Landing Page', 'kitaletsgo.co'],
    liveUrl: 'http://localhost/kitaletsgo/',
    repoUrl: 'https://github.com/bynformatic',
    year: '2025',
  },
  {
    id: 'kitaletsgo-catalog',
    title: 'kitaletsgo.co — Katalog & Pencarian',
    category: 'Website Usaha • E-Catalog',
    description:
      'Fitur pencarian alat dan filter kategori (Tenda, Carrier & Tas, Alat Tidur, Alat Masak, hingga Pricelist) untuk memudahkan pelanggan memilih perlengkapan.',
    longDescription:
      'Sistem katalog interaktif pada kitaletsgo.co yang mendukung pencarian real-time dan filter multi-kategori untuk layanan sewa harian maupun pembelian perlengkapan pribadi pendakian.',
    image: `${import.meta.env.BASE_URL}images/kitaletsgo-2.png`,
    tags: ['Filter Kategori', 'Live Search', 'E-Catalog', 'kitaletsgo.co'],
    liveUrl: 'http://localhost/kitaletsgo/',
    repoUrl: 'https://github.com/bynformatic',
    year: '2025',
  },
  {
    id: 'kitaletsgo-guide',
    title: 'kitaletsgo.co — Panduan Sewa & Checkout',
    category: 'Website Usaha • Alur Pemesanan',
    description:
      'Panduan pemesanan 4 langkah (Pilih Produk, Checkout & Konfirmasi WhatsApp admin, Pembayaran & Jaminan, Ambil & Kembalikan) beserta ketentuan sewa.',
    longDescription:
      'Halaman alur pemesanan dan syarat sewa/beli di kitaletsgo.co yang dirancang jelas agar pelanggan memahami proses checkout ke WhatsApp admin, jaminan identitas, hingga pengambilan di basecamp Jakarta Selatan.',
    image: `${import.meta.env.BASE_URL}images/kitaletsgo-3.png`,
    tags: ['User Flow', 'WhatsApp Checkout', 'UX Writing', 'kitaletsgo.co'],
    liveUrl: 'http://localhost/kitaletsgo/',
    repoUrl: 'https://github.com/bynformatic',
    year: '2025',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-aico-istn',
    title: 'Bikin AI dari 0',
    issuer: 'AICO X ISTN',
    date: '2025',
    credentialId: 'AICO-ISTN-AI0',
    skills: ['Artificial Intelligence', 'Fundamental AI', 'Model Workflow'],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'React',
    category: 'Frontend',
    level: 'Intermediate+',
    description: 'Hooks, component architecture, interactive UI state',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Intermediate',
    description: 'Type safety, clean interfaces, maintainable code',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Intermediate+',
    description: 'Responsive design systems & modern dark-mode styling',
  },
  {
    name: 'Framer Motion',
    category: 'Frontend',
    level: 'Intermediate',
    description: 'Page transitions, scroll animations, micro-interactions',
  },
  {
    name: 'Figma & UI/UX',
    category: 'Frontend',
    level: 'Intermediate+',
    description: 'Wireframing, prototyping, user-centered interface design',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    level: 'Intermediate+',
    description: 'Async/await, DOM manipulation, modern JS patterns',
  },
  {
    name: 'Node.js & Express',
    category: 'Backend & Data',
    level: 'Intermediate',
    description: 'RESTful APIs, routing, server-side logic',
  },
  {
    name: 'PHP / Laravel',
    category: 'Backend & Data',
    level: 'Intermediate',
    description: 'Fullstack web development & business logic',
  },
  {
    name: 'MySQL / PostgreSQL',
    category: 'Backend & Data',
    level: 'Intermediate',
    description: 'Relational database design & SQL queries',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools & Cloud',
    level: 'Intermediate+',
    description: 'Version control, branching, collaborative repositories',
  },
  {
    name: 'Vite',
    category: 'Tools & Cloud',
    level: 'Intermediate+',
    description: 'Fast frontend tooling & production bundling',
  },
  {
    name: 'REST API & Local Server',
    category: 'Tools & Cloud',
    level: 'Intermediate',
    description: 'API integration, testing, local web deployment',
  },
];
