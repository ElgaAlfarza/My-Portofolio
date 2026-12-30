export const WHATSAPP_URL = 'https://wa.me/6285238208849'
export const EMAIL_ADDRESS = 'elgaalfarezabumigora@gmail.com'
export const LINKEDIN_URL = 'https://linkedin.com/in/elga-alfareza'
export const GITHUB_URL = 'https://github.com/ElgaAlfarza'
export const TIKTOK_URL = 'https://www.tiktok.com/@ur_bigboz'

export const LOCKED_DOCUMENTS = [
  {
    id: 'ijazah',
    labelId: 'Ijazah S1 Ilmu Komputer (S.Kom.)',
    labelEn: 'Bachelor of Computer Science Diploma (Ijazah S.Kom.)',
    descId: 'Salinan ijazah resmi Universitas Bumigora (dikirim privat setelah persetujuan)',
    descEn: 'Official Universitas Bumigora diploma (sent privately upon approval)',
    defaultChecked: true,
  },
  {
    id: 'petikan-nilai',
    labelId: 'Petikan Nilai / Transkrip Akademik (IPK 3.76)',
    labelEn: 'Official Academic Transcript / Grade Record (GPA 3.76)',
    descId: 'Rekapitulasi nilai lengkap 144 SKS Semester 1–8',
    descEn: 'Complete 144-credit academic grade record across Semesters 1–8',
    defaultChecked: true,
  },
  {
    id: 'surat-kerja',
    labelId: 'Surat Pengalaman Kerja (Paklaring)',
    labelEn: 'Employment Verification / Reference Letters',
    descId: 'Surat keterangan pengalaman kerja resmi (mis. IPHI, pengalaman operasional)',
    descEn: 'Official employment verification & experience certificates',
    defaultChecked: false,
  },
  {
    id: 'sertifikat-pdf',
    labelId: 'Lampiran PDF Sertifikat Resmi (BSrE / BPVP / MBKM)',
    labelEn: 'Official Certificate PDFs (BSrE / BPVP Kemnaker / MBKM)',
    descId: 'Salinan PDF bertanda tangan elektronik lengkap',
    descEn: 'Full digitally-signed official training certificate PDFs',
    defaultChecked: false,
  },
  {
    id: 'riset-paper',
    labelId: 'Salinan Full Paper Jurnal SINTA 4 & Info Buku ISBN',
    labelEn: 'SINTA 4 Research Full Paper & ISBN Book Overview',
    descId: 'Naskah riset CNN Aksara Sasak & pratinjau publikasi',
    descEn: 'CNN Sasak script classification paper & publication preview',
    defaultChecked: false,
  },
]

export const FAVORITE_BOOKS = [
  {
    id: 'eat-and-run',
    title: 'Eat & Run',
    subtitle: 'My Unlikely Journey to Ultramarathon Greatness',
    author: 'Scott Jurek',
    coAuthor: 'with Steve Friedman',
    cover: '/books/eat-and-run.png',
    pillar: 'Ketahanan & Konsistensi',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    accentDot: 'bg-emerald-600',
    quote:
      'Batas kemampuan fisik dan mental kita jauh melampaui apa yang kita bayangkan. Daya tahan sejati dibangun dari konsistensi langkah demi langkah di tengah kelelahan.',
    personalImpact:
      'Membentuk ketangguhan mental dalam menghadapi sesi debugging sistem yang kompleks, sprint pengembangan panjang, dan menjaga fokus operasional server secara konsisten.',
    coreTakeaways: [
      {
        label: 'Fokus Jangka Panjang',
        desc: 'Mempertahankan ketenangan dan ketelitian saat menyelesaikan masalah teknis yang rumit.',
      },
      {
        label: 'Disiplin Holistik',
        desc: 'Menjaga keseimbangan kebugaran fisik dan kejernihan berpikir sebagai fondasi kerja profesional.',
      },
      {
        label: 'Ketahanan Operasional',
        desc: 'Tetap terukur dan dapat diandalkan ketika beban sistem mencapai titik puncak.',
      },
    ],
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    subtitle: 'Tiny Changes, Remarkable Results',
    author: 'James Clear',
    coAuthor: 'Practical Systems Framework',
    cover: '/books/atomic-habits.png',
    pillar: 'Sistem & Perbaikan +1%',
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
    accentDot: 'bg-purple-600',
    quote:
      'You do not rise to the level of your goals. You fall to the level of your systems. Perbaikan kecil 1% setiap hari menghasilkan peningkatan kualitas yang signifikan dalam jangka panjang.',
    personalImpact:
      'Menjadi dasar kebiasaan kerja saya: keandalan operasional sistem, kode yang bersih, dan akurasi data inventori lahir dari SOP dan disiplin kecil yang dijalankan setiap hari.',
    coreTakeaways: [
      {
        label: 'Sistem di Atas Target',
        desc: 'Membangun alur kerja terstruktur dan checklist verifikasi agar kualitas terjaga secara konsisten.',
      },
      {
        label: 'Pembelajaran Berkelanjutan',
        desc: 'Meningkatkan kompetensi Python ML, Full Stack, dan automasi secara bertahap setiap hari.',
      },
      {
        label: 'Efisiensi Lingkungan Kerja',
        desc: 'Merapikan peralatan kerja (VS Code, Git CI/CD, dokumentasi) untuk meminimalkan hambatan eksekusi.',
      },
    ],
  },
  {
    id: 'how-to-make-shit-happen',
    title: 'How to Make Sh*t Happen',
    subtitle: 'Make More Money. Get in Better Shape. Control Your Life.',
    author: 'Sean Whalen',
    coAuthor: 'Accountability & Execution',
    cover: '/books/make-shit-happen.png',
    pillar: 'Tanggung Jawab & Eksekusi',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    accentDot: 'bg-amber-600',
    quote:
      'Hentikan keraguan berlebih. Ambil tanggung jawab penuh atas setiap hasil, bergerak cepat, dan wujudkan rencana menjadi karya nyata yang terukur.',
    personalImpact:
      'Mendorong etos kepemilikan penuh (ownership): berfokus pada penyelesaian masalah secara langsung, menuntaskan deployment, dan mempertanggungjawabkan hasil kerja.',
    coreTakeaways: [
      {
        label: 'Kepemilikan Penuh',
        desc: 'Saat muncul kendala pada aplikasi atau server, fokus utama adalah menemukan akar masalah dan menyelesaikannya.',
      },
      {
        label: 'Orientasi Tindakan',
        desc: 'Mengubah rancangan menjadi prototipe fungsional dan solusi nyata tanpa menunda-nunda.',
      },
      {
        label: 'Keseimbangan Peran',
        desc: 'Menyelaraskan integritas pribadi, kesehatan, komunikasi tim, dan produktivitas kerja.',
      },
    ],
  },
]

export const PROJECTS_DATA = [
  {
    id: 'minegate-system',
    filterCategories: ['fullstack'],
    verifiedBadge: 'Enterprise K3 Verified',
    verifiedIcon: 'fa-solid fa-shield-halved text-emerald-700',
    prdTabLabel: 'PRD & Filosofi K3',
    title: 'MINEGATE — Mining Vehicle Gate Management System',
    subtitle: 'Portal Kontrol Gerbang, Validasi K3 & Logistik Armada Tambang Terpadu',
    category: 'Full Stack Enterprise Cloud',
    badge: 'Latest Release 2026',
    badgeColor: 'bg-amber-500 text-slate-950',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-6 w-28 h-5 rotate-1',
    previewImage: '/assets/projects/minegate-dashboard-web.webp',
    screenshots: [
      { id: 'mg-1', label: 'Executive Dashboard & Overstay', url: '/assets/projects/minegate-dashboard-web.webp', desc: 'Dashboard analitik armada tambang, KPI hauling harian, volume per jam (WITA), dan peringatan overstay kritis >8 jam', type: 'desktop' },
      { id: 'mg-2', label: 'Pos Gerbang Operasional (/gate)', url: '/assets/projects/minegate-gate-web.webp', desc: 'Sistem check-in & out multi-gate dengan validasi Hard Blocker K3, verifikasi SIMPER, anti-duplicate, dan kalkulasi jarak', type: 'desktop' },
      { id: 'mg-3', label: 'Portal Otentikasi RBAC (/login)', url: '/assets/projects/minegate-login-web.webp', desc: 'Industrial command login dengan RBAC 3-tingkat (Officer, Supervisor, Admin) berproteksi JWT HttpOnly Secure Cookie', type: 'desktop' }
    ],
    tech: ['Next.js 14 (App Router)', 'TypeScript 5', 'Tailwind CSS', 'Google Sheets API v4', 'JWT (jose)', 'Zod', 'Vitest', 'Bcryptjs', 'Date-fns (WITA)'],
    description: 'Sistem pencatatan logistik keluar-masuk kendaraan tambang terbuka (open-pit mining) berkecepatan tinggi tanpa dependensi sensor IoT yang rentan lumpur dan debu. Dilengkapi validasi kelaikan K3 otomatis, pencegahan duplikasi check-in, mitigasi armada overstay real-time, dan arsitektur backend konkurensi berbasis Google Sheets API v4.',
    highlights: [
      'Role-Based Access Control (RBAC): 3 tingkatan hak akses terproteksi (Officer, Supervisor, Admin)',
      'Validasi K3 & Kelaikan: Unit maintenance/inactive ditolak otomatis & anti-duplicate check-in',
      'Mitigasi Insiden K3: Sistem deteksi otomatis armada overstay (> 8 jam di pit) secara real-time',
      'Persistence Gateway: Google Sheets API v4 dengan In-Memory Mutex Lock, Cache TTL 10s, & Retry Backoff'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/minegate',
    prdUrl: 'https://github.com/ElgaAlfarza/minegate/blob/main/docs/PRD.md',
    archUrl: 'https://github.com/ElgaAlfarza/minegate/blob/main/docs/ARCHITECTURE.md',
    prd: {
      philosophy: 'Operasional pertambangan terbuka (open-pit mining) menuntut pencatatan arus kendaraan secara disiplin, cepat, dan presisi. MINEGATE dirancang khusus untuk pencatatan manual oleh petugas pos gerbang (industrial command aesthetic) tanpa ketergantungan pada sensor IoT, ANPR otomatis, atau loop detector yang sering gagal akibat debu tambang tebal, lumpur, dan getaran alat berat.',
      targetSLA: 'Siklus waktu pencatatan check-in di bawah 15 detik per unit kendaraan di pos barrier.',
      problemStatements: [
        {
          title: 'Kerentanan Logbook Kertas Konvensional',
          desc: 'Formulir kertas rawan robek, basah, dan kotor akibat cuaca ekstrem pit tambang. Rekonsiliasi log harian berjalan lambat dan rentan human error.',
          icon: 'fa-solid fa-file-excel',
          badge: 'Operasional Lapangan'
        },
        {
          title: 'Risiko Pelanggaran K3 & Kelaikan Kendaraan',
          desc: 'Tanpa validasi digital instan, unit yang sedang dijadwalkan maintenance atau sopir dengan SIMPER kedaluwarsa berpotensi lolos masuk ke jalur hauling berisiko tinggi.',
          icon: 'fa-solid fa-triangle-exclamation',
          badge: 'Keselamatan K3'
        },
        {
          title: 'Blindspot Armada Overstay di Dalam Pit',
          desc: 'Pengawas kesulitan memantau unit yang tertahan lebih dari 8 jam di dalam pit, yang menjadi indikator kritis unit amblas, kerusakan mekanis, atau insiden darurat.',
          icon: 'fa-solid fa-clock-rotate-left',
          badge: 'Visibilitas Armada'
        }
      ],
      userRoles: [
        {
          role: 'Operator Barrier (OFFICER)',
          badge: 'Pos Gerbang Lapangan',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          tasks: [
            'Pemeriksaan fisik identitas kendaraan, nomor polisi, dan kode lambung di pos gerbang.',
            'Input data check-in kedatangan dan verifikasi masa berlaku SIMPER pengemudi.',
            'Input check-out kepulangan, verifikasi kargo muatan, dan kalkulasi odometer trip.',
            'Buka barrier gate dan cetak tiket gate pass fisik resmi untuk dibawa pengemudi.'
          ]
        },
        {
          role: 'Supervisor Pit (SUPERVISOR)',
          badge: 'Pengawas Operasional',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Memantau live dashboard analitik dan KPI hauling harian secara real-time.',
            'Mengawasi unit aktif di dalam pit dan menindaklanjuti peringatan armada overstay (>8 jam).',
            'Berkoordinasi intensif via radio VHF dengan safety officer, marshall, dan mekanik.'
          ]
        },
        {
          role: 'System Administrator (ADMIN)',
          badge: 'Tata Kelola & Audit',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Manajemen master data 20+ kendaraan tambang (Dump Truck, Light Vehicle, Fuel, Water).',
            'Manajemen master data pengemudi dan verifikasi nomor SIMPER K3.',
            'Manajemen akun pengguna sistem, pembagian pos stasiun, dan ekspor CSV audit log.'
          ]
        }
      ]
    },
    workflow: {
      checkInSteps: [
        {
          step: '01',
          name: 'Input Kendaraan & Sopir',
          desc: 'Petugas memilih kode unit / plat nomor dan menginput pengemudi di stasiun gerbang aktif (/gate).'
        },
        {
          step: '02',
          name: 'Pemeriksaan Hard-Blocker K3',
          desc: 'Sistem mengecek status unit. Jika berstatus MAINTENANCE atau INACTIVE, sistem langsung menolak check-in (HTTP 422).'
        },
        {
          step: '03',
          name: 'Anti-Duplicate & Driver Check',
          desc: 'Verifikasi status log. Jika unit atau sopir sudah tercatat INSIDE di pit, check-in dicekal (HTTP 409 Conflict).'
        },
        {
          step: '04',
          name: 'Validasi Odometer Masuk',
          desc: 'Memastikan nilai odometer masuk tidak lebih kecil dari catatan odometer terakhir kendaraan (mencegah regresi data).'
        },
        {
          step: '05',
          name: 'Mutex Lock & Append Log',
          desc: 'In-Memory Mutex Lock mengunci penulisan, mencatat baris baru berstatus INSIDE, dan menerbitkan tiket gate pass.'
        }
      ],
      checkOutSteps: [
        {
          step: '01',
          name: 'Pilih Unit di Roster INSIDE',
          desc: 'Petugas memilih kendaraan yang akan keluar dari tabel armada aktif di dalam area pit.'
        },
        {
          step: '02',
          name: 'Inspeksi Kargo & Odometer Keluar',
          desc: 'Petugas memeriksa kondisi muatan (Kosongan vs Muatan Penuh) serta menginput angka odometer keluar unit.'
        },
        {
          step: '03',
          name: 'Kalkulasi Otomatis Trip Math',
          desc: 'Sistem menghitung jarak tempuh ritase secara presisi (odometer keluar - odometer masuk).'
        },
        {
          step: '04',
          name: 'Pembaruan Atomic Google Sheets',
          desc: 'Status log diperbarui menjadi OUT, waktu kepulangan tercatat, dan last_odometer kendaraan di-update otomatis.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Edge Middleware (Edge Runtime)',
          desc: 'Verifikasi stateless session cookie JWT (minegate_token) via jose, proteksi rute halaman dan API berdasarkan Role (Officer, Supervisor, Admin).'
        },
        {
          layer: 'Layer 2: Standardized Route Handlers',
          desc: 'Endpoint API terstruktur (/api/gate, /api/dashboard, /api/vehicles, /api/logs) dengan validasi skema Zod dan penanganan error terpusat.'
        },
        {
          layer: 'Layer 3: Core Service Layer (7 Aturan Bisnis)',
          desc: 'Menegakkan 7 aturan bisnis tambang: Hard Blocker K3, Anti-Duplicate, Odometer Progression, Driver Eligibility, Atomic Checkout, dan Dynamic Overstay Calculation.'
        },
        {
          layer: 'Layer 4: In-Memory Mutex Lock & Caching Gateway',
          desc: 'withSheetsLock mencegah race condition penulisan paralel, in-memory cache TTL 10 detik mengurangi beban kuota Google API v4, dan Exponential Backoff Retry (maks 3x).'
        },
        {
          layer: 'Layer 5: Google Sheets API v4 Persistence',
          desc: 'Spreadsheet enterprise 4 tab terstruktur (vehicles, drivers, gate_logs, users) dengan timestamp ISO 8601 zona WITA (+08:00 Asia/Makassar).'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Pos Gerbang Operasional (/gate)',
        badge: 'Core Operations',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-torii-gate',
        items: [
          'Multi-Gate Stations: Stasiun Gate 1 (Utama Pit), Gate 2 (Hauling West), dan Gate 3 (Workshop & ROM).',
          'Check-in Kilat (<15 detik) dengan autocomplete kode unit, plat nomor, dan perusahaan pemilik armada.',
          'Hard-Blocker K3 Otomatis: Pencekalan unit berstatus MAINTENANCE langsung dari sistem untuk keselamatan.',
          'Validasi SIMPER Pengemudi: Memastikan sopir aktif dan memiliki izin mengemudi tambang yang masih berlaku.',
          'Trip Distance Math: Kalkulasi otomatis jarak tempuh perjalanan unit saat proses check-out keluar.',
          'Inspeksi Kargo & Cetak Gate Pass: Checklist visual kondisi bak/kabin muatan dan pencetakan bukti resmi.'
        ]
      },
      {
        module: 'Executive Dashboard & Mitigasi Overstay (/dashboard)',
        badge: 'Real-time Telemetry',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-chart-line',
        items: [
          '4 Kartu KPI Utama: Di Dalam Area, Ritase Masuk Hari Ini, Ritase Keluar Hari Ini, dan Overstay Kritis (>8 Jam).',
          'Traffic Flow Hourly Chart: Visualisasi grafik batang volume keluar-masuk per jam (06:00 - 14:00 WITA).',
          'Fleet Composition Donut: Persentase Dump Truck (55%), Fuel Truck (20%), Light Vehicle (15%), Water Tank (10%).',
          '7-Day Hauling Trend: Visualisasi grafik garis tren produktivitas ritase selama seminggu terakhir.',
          'Interactive Unit Roster: Tabel kendaraan di dalam pit dengan filter cepat (Semua, Overstay, DT, LV).',
          'Live Activity Ticker: Rekam jejak transaksi pos gerbang terkini yang diperbarui otomatis.'
        ]
      },
      {
        module: 'Riwayat Logbook & Audit Trail (/logs)',
        badge: 'Compliance & Export',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-clock-rotate-left',
        items: [
          'Log Audit Transaksional: Penomoran ID urut harian unik (LOG-YYYYMMDD-001) untuk setiap pergerakan unit.',
          'Pencarian Multi-Parameter: Cari berdasarkan kode lambung, plat nomor, nama sopir, atau nomor surat jalan.',
          'Filter Status & Tanggal: Filter berdasarkan status INSIDE vs OUT, filter rentang tanggal, dan filter pos gate.',
          'Ekspor CSV UTF-8 dengan BOM: Unduh laporan rekapitulasi data lengkap yang langsung terbaca rapi di Microsoft Excel.'
        ]
      },
      {
        module: 'Master Data & Akses RBAC (/vehicles, /drivers, /login)',
        badge: 'Enterprise Governance',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-shield-halved',
        items: [
          'Manajemen Armada Kendaraan: Registrasi kode lambung unik, tipe unit, brand/model, kapasitas, dan status kelaikan.',
          'Manajemen Pengemudi & SIMPER: Profil sopir, kontak darurat, perusahaan, dan masa kedaluwarsa SIMPER K3.',
          'Role-Based Access Control (RBAC): Pembagian wewenang ketat antara Officer (Pos), Supervisor (Pit), dan Admin.',
          'Keamanan Stateless JWT: Token terenkripsi dalam HttpOnly secure cookie dengan masa aktif 8 jam.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Frontend & UI Engineering',
        icon: 'fa-solid fa-laptop-code',
        color: 'text-indigo-600',
        items: [
          { name: 'Next.js 14 (App Router)', role: 'Framework React fullstack modern dengan Server & Client Components untuk performa tinggi.' },
          { name: 'React 18', role: 'State management interaktif untuk dashboard telemetri dan antarmuka pos gerbang.' },
          { name: 'Tailwind CSS', role: 'Desain responsif tema Industrial Command (#0f172a, aksen amber & emerald K3).' },
          { name: 'Lucide React & FontAwesome', role: 'Ikonografi industrial konsisten untuk status kendaraan dan rambu keselamatan K3.' }
        ]
      },
      {
        category: 'Backend, API & Konkurensi',
        icon: 'fa-solid fa-server',
        color: 'text-purple-600',
        items: [
          { name: 'TypeScript 5', role: 'Type safety ketat end-to-end dari skema Google Sheets hingga komponen antarmuka.' },
          { name: 'Zod v3', role: 'Validasi skema runtime untuk semua payload request API check-in, check-out, dan otentikasi.' },
          { name: 'In-Memory Mutex Lock', role: 'Mencegah race condition ketika beberapa petugas menginput kendaraan yang sama bersamaan.' },
          { name: 'In-Memory Cache (TTL 10s)', role: 'Mengoptimalkan kuota read Google Sheets API dengan invalidasi otomatis saat penulisan.' },
          { name: 'Date-fns & Date-fns-tz', role: 'Standardisasi perhitungan timestamp ISO 8601 berbasis zona WITA (+08:00 Asia/Makassar).' }
        ]
      },
      {
        category: 'Keamanan, RBAC & Otentikasi',
        icon: 'fa-solid fa-lock',
        color: 'text-emerald-600',
        items: [
          { name: 'Next.js Edge Middleware', role: 'Pemeriksaan sesi JWT pada lapisan edge sebelum request mencapai handler rute.' },
          { name: 'Jose (JWT Library)', role: 'Penandatanganan dan verifikasi token JWT stateless disimpan di HttpOnly SameSite=Lax cookie.' },
          { name: 'Bcryptjs', role: 'Hashing kata sandi satu arah dengan salt rounds untuk keamanan kredensial pengguna.' },
          { name: 'Role Guards (3 Tiers)', role: 'OFFICER (input pos), SUPERVISOR (dashboard & mitigasi overstay), ADMIN (master data & audit).' }
        ]
      },
      {
        category: 'Persistence & Integrasi Cloud',
        icon: 'fa-solid fa-database',
        color: 'text-amber-600',
        items: [
          { name: 'Google Sheets API v4', role: 'Penyimpanan data cloud tanpa server database SQL terpisah, mudah diakses manajemen.' },
          { name: 'Exponential Backoff Retry', role: 'Mekanisme coba ulang cerdas (maks 3x) saat menghadapi rate limit (429) atau server lag (5xx).' },
          { name: 'Structured Tab Schemas', role: '4 tab terstruktur: vehicles, drivers, gate_logs, dan users dengan relasi logis terpelihara.' }
        ]
      },
      {
        category: 'Quality Assurance & Testing',
        icon: 'fa-solid fa-vial-circle-check',
        color: 'text-rose-600',
        items: [
          { name: 'Vitest 5.1', role: 'Unit & integration test cepat untuk 7 aturan bisnis kelaikan K3 dan service layer.' },
          { name: 'Automated Seed Script', role: 'Script TSX mandiri untuk inisialisasi data 20 kendaraan, 15 sopir, dan 60 log transaksi.' },
          { name: 'ESLint & Prettier', role: 'Penjaminan kualitas kode bersih berstandar clean code enterprise.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Tab Google Sheets Persistence Gateway',
      badge: 'Zona WITA (+08:00 Asia/Makassar)',
      description: 'Arsitektur data menggunakan 4 tab Google Sheets terstruktur dengan penegakan relasi logis di Repository Layer:',
      tables: [
        { name: '1. vehicles (9 Kolom)', fields: 'vehicle_id, unit_code, plate_number, type, brand_model, owner_company, status, last_odometer, created_at' },
        { name: '2. drivers (7 Kolom)', fields: 'driver_id, name, license_type, company, phone, status, created_at' },
        { name: '3. gate_logs (13 Kolom)', fields: 'log_id, vehicle_id, driver_id, gate, purpose, destination, time_in, time_out, odometer_in, odometer_out, status, officer_id, notes' },
        { name: '4. users (7 Kolom)', fields: 'user_id, name, username, password_hash, role, status, created_at' }
      ]
    }
  },
  {
    id: 'finextrade-algo',
    filterCategories: ['fintech', 'ai'],
    verifiedBadge: 'Quant Risk Verified (38/38 Tests)',
    verifiedIcon: 'fa-solid fa-chart-line text-blue-700',
    prdTabLabel: 'PRD & Manajemen Risiko',
    title: 'FinexTrade — Quantitative Algorithmic Trading & Risk Control Terminal',
    subtitle: 'Institutional MT5 Direct IPC, Deterministic Fibonacci & EMA Signal Pipeline, and SQLite Persistent Risk Guardrails',
    category: 'Fintech & Algorithmic Trading',
    badge: 'Quantitative Algo Trading',
    badgeColor: 'bg-blue-600 text-white',
    tape: 'washi-tape-blue',
    tapePosition: '-top-3 left-8 w-28 h-5 rotate-1',
    previewImage: '/assets/projects/finextrade-terminal-web.svg',
    screenshots: [
      { id: 'ft-1', label: 'Terminal Trading & 3 Pillars HUD', url: '/assets/projects/finextrade-terminal-web.svg', desc: 'Dashboard trading kuantitatif real-time dengan candlestick XAUUSD M5, zona retest Fibonacci 61.8%, radar berita high-impact USD, dan HUD 3 Pilar Trading Profesional', type: 'desktop' },
      { id: 'ft-2', label: 'Arsitektur Risiko & Circuit Breaker', url: '/assets/projects/finextrade-risk-web.svg', desc: 'Diagram alir perlindungan modal berlapis: Persistent Daily Circuit Breaker (-3.0R), Monotonic Profit Lock non-decreasing, dan jurnal audit trade SQLite atomik', type: 'desktop' },
      { id: 'ft-3', label: 'Evaluasi Out-of-Sample Walk-Forward', url: '/assets/projects/finextrade-oos-web.svg', desc: 'Tabel evaluasi kuantitatif walk-forward jujur pada 25.000 candle XAUUSD M5, rincian friksi biaya transaksi scalping 46%, dan laporan status 38/38 pengujian Pytest', type: 'desktop' }
    ],
    tech: ['Python 3.11+', 'FastAPI', 'MetaTrader 5 Direct IPC', 'SQLite3', 'NumPy & Pandas', 'WebSockets', 'Pytest (38 Tests)', 'Tailwind CSS'],
    description: 'Sistem trading algoritmik berbasis Python berstandar institusional untuk MetaTrader 5 (MT5 Direct IPC) dan Paper Trading Simulator lokal terisolasi. Dibangun dengan fokus utama pada prinsip deterministik matematika murni tanpa halusinasi AI, fail-closed security, integritas data kuantitatif, dan perlindungan modal berlapis (Persistent Daily Circuit Breaker -3.0R & Monotonic Profit Lock).',
    highlights: [
      'Eksekusi sinyal deterministik 100% berbasis pandas & numpy (EMA Trend, Fibonacci 61.8% Retest Zone, ADX Filter) tanpa melibatkan halusinasi LLM pada jalur kritis',
      'Perlindungan modal mutlak: Persistent Daily Circuit Breaker (-3.0R) tersimpan atomik di SQLite & Monotonic Profit Lock berjenjang non-decreasing',
      'Fail-Closed News Shield yang menahan order 30 menit sebelum/sesudah berita USD High-Impact atau saat data kalender offline/stale (>24 jam)',
      'Riset empiris out-of-sample transparan pada 25.000 candle XAUUSD M5 membuktikan friksi biaya scalping (spread 1.8 pip + slippage 0.5 pip = 46% target)',
      '38 rangkaian unit test otomatis Pytest (Fase 0 - Fase 5) memvalidasi zero-trust security, anti-repaint determinism, risk rules, dan paritas backtest'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/FinexTrade',
    prdUrl: 'https://github.com/ElgaAlfarza/FinexTrade#readme',
    prd: {
      philosophy: 'Trading instrumen dengan leverage tinggi seperti Forex dan Emas (XAUUSD) menuntut disiplin manajemen risiko yang ketat dan deterministik. FinexTrade dibangun dengan filosofi institusional: modal adalah pertahanan utama seorang trader kuantitatif. Segala bentuk optimisme palsu (curve-fitting backtest) dieliminasi melalui metodologi validasi out-of-sample walk-forward yang jujur, eliminasi keterlibatan AI generatif dalam eksekusi order (zero hallucination risk), dan penerapan circuit breaker atomik yang tidak dapat di-reset oleh restart server.',
      targetSLA: 'Eksekusi order lokal < 25ms via MT5 Direct IPC Windows, latensi stream WebSocket telemetri < 50ms, dan fail-closed news validation < 5ms.',
      problemStatements: [
        {
          title: 'Overfitting & Curve Fitting Ilusi Profit',
          desc: 'Mayoritas robot trading komersial mengoptimalkan parameter secara berlebihan pada data historis (in-sample) sehingga terlihat fantastis namun kolaps saat diterjunkan ke pasar nyata karena tidak memperhitungkan out-of-sample drift.',
          icon: 'fa-solid fa-chart-line',
          badge: 'Riset Kuantitatif'
        },
        {
          title: 'Bencana Emosional & Revenge Trading saat Drawdown',
          desc: 'Trader manual kerap melipatgandakan lot (martingale) saat mengalami kerugian beruntun, berujung margin call. Sistem otomatis tanpa circuit breaker fisik juga rentan terhadap looping error tak terkendali.',
          icon: 'fa-solid fa-triangle-exclamation',
          badge: 'Manajemen Risiko'
        },
        {
          title: 'Volatilitas Ekstrem Berita Ekonomi Makro',
          desc: 'Rilis berita Non-Farm Payrolls (NFP), FOMC, atau CPI sering memicu pelebaran spread drastis dan slippage masif yang menghancurkan stop loss standar dalam hitungan detik.',
          icon: 'fa-solid fa-bolt',
          badge: 'News Volatility'
        },
        {
          title: 'Risiko Halusinasi AI pada Eksekusi Finansial Langsung',
          desc: 'Menggunakan Large Language Model (LLM) untuk memutuskan beli/jual secara real-time sangat berbahaya karena sifat non-deterministik dan potensi halusinasi prompt yang tidak dapat diprediksi.',
          icon: 'fa-solid fa-brain',
          badge: 'Zero Hallucination'
        }
      ],
      userRoles: [
        {
          role: 'Algorithmic & Quantitative Trader',
          badge: 'Algo Operator',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Memerlukan terminal eksekusi otomatis dengan latensi rendah (<25ms) via MT5 Direct IPC Windows.',
            'Kalkulasi sinyal deterministik berbasis time-series (EMA Ribbon & Fibonacci Retest) tanpa repaint.',
            'Manajemen posisi otomatis dan monitoring telemetri real-time via WebSocket.'
          ]
        },
        {
          role: 'Prop Firm Trader & Risk Manager',
          badge: 'Risk Supervisor',
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
          tasks: [
            'Membutuhkan penegakan batas kerugian harian mutlak (daily drawdown limit) yang tahan restart server.',
            'Memastikan akun trading lolos audit aturan prop firm dengan Persistent Daily Circuit Breaker -3.0R.',
            'Mengontrol ukuran lot dinamis berbasis persentase risiko tetap per trade (1.0% equity).'
          ]
        },
        {
          role: 'Software Engineer & Financial Researcher',
          badge: 'Quant Researcher',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Membutuhkan arsitektur kode bersih berstandar PEP 8 dengan type hinting Python ketat.',
            'Rangkaian unit test otomatis lengkap (38/38 passed) dengan driver mock MT5 terisolasi.',
            'Evaluasi out-of-sample walk-forward transparan pada 25.000 candle riil tanpa curve-fitting.'
          ]
        }
      ],
      kpis: [
        { metric: 'Daily Loss Hard Ceiling', target: '-3.0R Terkunci SQLite', achieve: 'Proteksi atomik aktif dan tidak dapat di-reset restart' },
        { metric: 'Friksi Biaya Transaksi Terkuantisasi', target: '46% dari Target Profit', achieve: 'Transparansi spread 1.8 pip + slippage 0.5 pip pada target 5 pip' },
        { metric: 'Cakupan Unit Test Suite', target: '38/38 Passed 100%', achieve: 'Memvalidasi security, determinisme, kejujuran, dan risiko' },
        { metric: 'Keandalan Fail-Closed Sinyal', target: 'Proteksi Penuh', achieve: 'News radar offline otomatis memblokir order demi proteksi modal' }
      ]
    },
    workflow: {
      primaryTitle: 'Pipeline Sinyal Deterministik 5 Tahap (XAUUSD M5)',
      primaryBadge: 'Deterministic Signal Pipeline',
      primaryIcon: 'fa-solid fa-chart-line',
      primaryColor: 'bg-blue-600',
      primaryStepColor: 'text-blue-700 bg-blue-100',
      primarySteps: [
        {
          step: '01',
          name: 'Ingest Bar M5 Terkonfirmasi',
          desc: 'Live engine mengambil 100 candle M5 terakhir dari MT5 IPC. Candle berjalan yang belum closed diabaikan demi integritas data anti-repaint.'
        },
        {
          step: '02',
          name: 'Trend Ribbon EMA 20/50/200',
          desc: 'Arah tren divalidasi matematika murni. Kondisi Bullish mewajibkan susunan EMA 20 > EMA 50 > EMA 200 dengan kemiringan positif konsisten.'
        },
        {
          step: '03',
          name: 'Zona Retest Fibonacci 61.8%',
          desc: 'Kalkulasi dinamis swing high/low lokal untuk memetakan level Fibonacci. Rebound harga pada zona 50.0% - 61.8% memvalidasi trigger entri.'
        },
        {
          step: '04',
          name: 'Filter ADX & Guard Spread',
          desc: 'ADX wajib > 25 untuk menyaring pasar sideways. Spread broker harus <= 2.2 pip, jika melebar sinyal otomatis ditolak.'
        },
        {
          step: '05',
          name: 'Routing Order & Stop Loss Server',
          desc: 'Order ditransmisikan ke MT5 Direct IPC atau Paper Simulator dengan SL & TP langsung terpasang di server broker.'
        }
      ],
      secondaryTitle: 'Protokol Perlindungan Modal 4 Lapisan',
      secondaryBadge: 'Capital Defense Loop',
      secondaryIcon: 'fa-solid fa-shield-halved',
      secondaryColor: 'bg-rose-600',
      secondaryStepColor: 'text-rose-700 bg-rose-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Persistent Daily Circuit Breaker',
          desc: 'Jika kerugian harian mencapai -3.0R, bot terkunci seketika. Status tersimpan di database SQLite dan bertahan walau server di-restart.'
        },
        {
          step: '02',
          name: 'Monotonic Profit Lock Guard',
          desc: 'Saat floating mencapai +1.5R, SL pindah ke Breakeven (+0.1R). Saat mencapai +2.5R, profit dikunci di +1.0R (non-decreasing).'
        },
        {
          step: '03',
          name: 'Dynamic Fractional Lot Sizing',
          desc: 'Volume lot dihitung dinamis dengan rumus: Lot = (Equity * 1%) / (SL_pips * Pip_Value) untuk menjaga risiko moneter konstan.'
        },
        {
          step: '04',
          name: 'Fail-Closed News Shield USD',
          desc: 'Order ditahan 30 menit sebelum dan sesudah rilis berita high-impact USD. Jika koneksi kalender gagal, sistem otomatis fail-closed.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Presentation & Web Telemetry',
          desc: 'Antarmuka web responsive dual-theme (Dark Neon Glass & Santorini Light), visualisasi HUD 3 Pilar, dan stream WebSocket real-time.'
        },
        {
          layer: 'Layer 2: FastAPI Gateway & Session Auth',
          desc: 'Server asinkron FastAPI dengan token sesi kriptografis (X-Session-Token), rate limiting, dan validasi skema ketat Pydantic.'
        },
        {
          layer: 'Layer 3: Quantitative Execution Engine',
          desc: 'Kalkulasi array numpy/pandas untuk analisis teknikal, state machine siklus hidup order, dan validator fail-closed guardrails.'
        },
        {
          layer: 'Layer 4: Hardware Broker Direct IPC',
          desc: 'Komunikasi antarproses berkecepatan tinggi langsung ke terminal MT5 di Windows OS tanpa dependensi cloud pihak ketiga.'
        },
        {
          layer: 'Layer 5: SQLite3 Persistence & Audit Store',
          desc: 'Penyimpanan transaksi lokal ACID compliant dengan WAL mode untuk status circuit breaker harian dan jurnal audit transaksi.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Trading Terminal & HUD 3 Pilar Trading',
        badge: 'Terminal Web UI',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-desktop',
        items: [
          'HUD 3 Pilar Trading Profesional: Panel indikator real-time yang memantau kesiapan Mindset, Risk Management, dan Method.',
          'Grafik Candlestick Real-Time XAUUSD M5: Visualisasi harga emas langsung dengan overlay EMA Ribbon (20/50/200) dan zona retest Fibonacci.',
          'Pemilih Mode Operasional Dual: Kemampuan beralih antara PAPER SIMULATOR (simulasi lokal terisolasi) dan MT5 DIRECT IPC (koneksi broker).',
          'Telemetri WebSocket Asinkron: Pembaharuan data harga bid/ask, floating P&L, status bot, dan timer berita tanpa reload halaman.'
        ]
      },
      {
        module: 'Risk Engine, Circuit Breaker & Profit Lock',
        badge: 'Capital Protection',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
        icon: 'fa-solid fa-shield-heart',
        items: [
          'Persistent Daily Circuit Breaker (-3.0R): Pelacak akumulasi kerugian harian atomik di SQLite, mengunci bot saat limit terlampaui.',
          'Monotonic Profit Lock Guard: Algoritma trailing stop non-decreasing yang mengunci profit secara berjenjang ketika harga menguntungkan.',
          'Dynamic Lot Sizing Presisi: Menghitung lot otomatis berdasarkan risiko tetap (1.0% equity) dan jarak stop loss teknikal.',
          'Fail-Closed Real Account Guard: Mode akun REAL diblokir keras di level kode program (ALLOW_LIVE_REAL=0) demi keselamatan modal.'
        ]
      },
      {
        module: 'News Shield & Fail-Closed Guardrails',
        badge: 'Macro Radar',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-satellite-dish',
        items: [
          'Radar Berita Berdampak Tinggi USD: Menahan aktivitas trading 30 menit sebelum dan sesudah rilis data ekonomi berdampak tinggi.',
          'Arsitektur Fail-Closed Aman: Bila umpan data kalender berita offline atau usang (>24 jam), sistem otomatis memblokir order.',
          'Dynamic Spread Threshold Filter: Mengukur spread broker real-time per tick. Jika melebihi 2.2 pip, sinyal langsung dibatalkan.',
          'Zero-Trust Credential Vault: Kredensial akun MT5 dibaca terisolasi dari .env lokal dan tidak pernah diekspos ke antarmuka web.'
        ]
      },
      {
        module: 'SQLite Audit Journal & Validasi Out-of-Sample',
        badge: 'Quantitative Research',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-database',
        items: [
          'Jurnal Audit Trade SQLite: Setiap transaksi (open, close, SL/TP hit) dicatat terperinci beserta alasan penutupan dan nilai R terealisasi.',
          'Evaluasi Walk-Forward Out-of-Sample: Pengujian kuantitatif jujur pada 25.000 candle Finex XAUUSD M5 membeberkan friksi biaya scalping 46%.',
          '38 Unit Test Otomatis Pytest: Rangkaian pengujian lengkap mencakup Keamanan, Determinisik Waktu, Kejujuran Metrik, Aturan Risiko, dan Backtest.',
          'Interval Kepercayaan Wilson 95%: Menghitung tingkat kepercayaan statistik untuk win rate guna menghindari ilusi curve-fitting.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Core Backend & API Service',
        icon: 'fa-brands fa-python',
        color: 'text-blue-600',
        items: [
          { name: 'Python 3.11+ / 3.12', role: 'Bahasa pemrograman utama dengan performa komputasi tinggi, type hinting ketat, dan dukungan ekosistem kuantitatif lengkap.' },
          { name: 'FastAPI & Uvicorn', role: 'Framework API asinkron berperforma tinggi untuk antarmuka REST, kontrol engine, dan streaming WebSocket telemetri real-time.' },
          { name: 'Pydantic v2', role: 'Validasi skema payload pesanan, konfigurasi akun, dan aturan verifikasi input yang ketat dan aman.' },
          { name: 'WebSockets', role: 'Komunikasi dua arah latensi rendah untuk stream tick harga, floating P&L, dan status circuit breaker ke frontend.' }
        ]
      },
      {
        category: 'Quantitative & Mathematical Computing',
        icon: 'fa-solid fa-square-root-variable',
        color: 'text-indigo-600',
        items: [
          { name: 'Pandas & NumPy', role: 'Kalkulasi array berkecepatan tinggi untuk indikator teknikal (EMA Ribbon, ADX, ATR, Swing High/Low, Fibonacci Retracements).' },
          { name: 'Scikit-Learn & SciPy', role: 'Analisis statistik regresi, estimasi interval kepercayaan (Wilson Score 95% CI), dan evaluasi distribusi return.' },
          { name: 'Deterministic Time-Series Logic', role: 'Aturan sinyal matematika murni tanpa ketergantungan pada model probabilistik generatif pada jalur eksekusi kritis.' }
        ]
      },
      {
        category: 'Broker Integration & Hardware IPC',
        icon: 'fa-solid fa-server',
        color: 'text-purple-600',
        items: [
          { name: 'MetaTrader 5 Python API', role: 'Pustaka resmi integrasi broker untuk transmisi order, pengambilan riwayat transaksi, dan pemantauan akun.' },
          { name: 'Direct Shared Memory IPC', role: 'Komunikasi antarproses langsung berkecepatan tinggi di OS Windows tanpa perantara HTTP cloud eksternal.' },
          { name: 'Paper Trading Simulator', role: 'Mesin simulasi internal terisolasi untuk menguji strategi secara realistis dengan simulasi spread dan slippage buatan.' }
        ]
      },
      {
        category: 'Persistence & Security Layer',
        icon: 'fa-solid fa-database',
        color: 'text-emerald-600',
        items: [
          { name: 'SQLite3 (WAL Mode)', role: 'Penyimpanan transaksi ACID lokal untuk pencatatan status circuit breaker harian dan jurnal audit transaksi.' },
          { name: 'Cryptographic Session Token', role: 'Autentikasi token sesi dinamis yang dihasilkan saat booting untuk memvalidasi setiap pemanggilan API dan WebSocket.' },
          { name: 'Zero-Trust Credential Isolation', role: 'Pemisahan kredensial broker dalam file .env lokal dengan sanitasi string otomatis pada seluruh berkas log.' }
        ]
      },
      {
        category: 'Testing & Quality Assurance',
        icon: 'fa-solid fa-vial-circle-check',
        color: 'text-rose-600',
        items: [
          { name: 'Pytest (38 Unit Tests)', role: 'Rangkaian pengujian otomatis berjenjang mencakup keamanan, determinisme, transparansi, aturan risiko, jurnal, dan paritas backtest.' },
          { name: 'Isolated MT5 Mock Driver', role: 'Sistem mock driver MT5 mandiri yang memungkinkan eksekusi rangkaian pengujian penuh tanpa memerlukan terminal MT5 aktif.' },
          { name: 'Walk-Forward OOS Evaluator', role: 'Script evaluasi out-of-sample terpisah untuk membuktikan performa strategi pada data yang belum pernah dilihat model.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Database SQLite3 Transaksional & Jurnal Audit',
      badge: 'SQLite3 ACID Compliant & WAL Mode',
      description: 'FinexTrade menggunakan arsitektur basis data relasional SQLite3 lokal dengan pencatatan status atomik untuk mencegah pemulihan saldo buatan atau modifikasi status risiko saat restart server:',
      tables: [
        { name: '1. daily_circuit_breaker (6 Kolom)', fields: 'date (TEXT PK), total_realized_r (REAL), trades_count (INTEGER), is_tripped (INTEGER), tripped_at (TEXT), updated_at (TEXT)' },
        { name: '2. trade_journal (14 Kolom)', fields: 'ticket (INTEGER PK), symbol (TEXT), direction (TEXT), open_price (REAL), close_price (REAL), stop_loss (REAL), take_profit (REAL), lots (REAL), pnl_cash (REAL), pnl_r (REAL), open_time (TEXT), close_time (TEXT), close_reason (TEXT), session_id (TEXT)' },
        { name: '3. news_calendar (7 Kolom)', fields: 'event_id (TEXT PK), title (TEXT), country (TEXT), impact (TEXT), release_time (TEXT), actual (REAL), forecast (REAL)' },
        { name: '4. account_vault (6 Kolom)', fields: 'account_id (TEXT PK), login_id (INTEGER), broker_server (TEXT), account_type (TEXT), is_active (INTEGER), created_at (TEXT)' }
      ]
    }
  },
  {
    id: 'tiktok-copilot',
    filterCategories: ['fullstack', 'ai', 'creative'],
    verifiedBadge: 'AI Video Pipeline',
    verifiedIcon: 'fa-solid fa-wand-magic-sparkles text-rose-700',
    prdTabLabel: 'PRD & Alur Produksi AI',
    title: 'Co-Pilot TikTok AI Video Creator & Prompt Center v2.0',
    subtitle: 'TikTok Vertical Video Automation, Google Gemini Prompt Center & Remotion Engine',
    category: 'Full Stack & AI Automation',
    badge: 'Flagship Web App',
    badgeColor: 'bg-[#FE2C55] text-white',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 left-6 w-28 h-5 -rotate-2',
    previewImage: '/assets/projects/copilot-tiktok-web.webp',
    screenshots: [
      { id: 'tt-1', label: 'Desktop Script Planner', url: '/assets/projects/copilot-tiktok-web.webp', desc: 'Tampilan desktop 1440x900 Script Planner dengan timeline durasi & preview scene', type: 'desktop' },
      { id: 'tt-2', label: 'AI Prompt Center', url: '/assets/projects/copilot-tiktok-prompt.webp', desc: 'Pusat prompt AI terintegrasi Google Gemini API untuk 5 scene visual & narasi', type: 'desktop' },
      { id: 'tt-3', label: 'Mobile Viewport PWA', url: '/assets/projects/copilot-tiktok-mobile.webp', desc: 'Tampilan mobile smartphone (412x915) responsif untuk edit naskah langsung dari HP', type: 'mobile' },
      { id: 'tt-4', label: 'Modal Edit Naskah', url: '/assets/projects/copilot-tiktok-modal.webp', desc: 'Modal dialog pengeditan naskah, timing narasi, dan konfigurasi API key', type: 'desktop' }
    ],
    tech: ['React 18', 'Remotion Engine', 'Google Gemini AI', 'Whisper CPP', 'Tailwind CSS', 'Vite', 'Node.js'],
    description: 'Dashboard otomasi konten video vertikal TikTok (9:16) dan perencana naskah multi-scene berbasis AI. Dilengkapi integrasi Google Gemini API untuk prompt visual & narasi otomatis, Remotion engine untuk render programmatic video Full HD (1080x1920), dan antarmuka Cyber Dark Modern (#FE2C55 & #25F4EE).',
    highlights: [
      'Perancangan alur 5-scene naskah otomatis dengan estimasi timing presisi (Hook, Problem, Climax, CTA)',
      'Pusat Prompt Center AI Gemini untuk generasi gambar vertikal 9:16 & narasi audio',
      'Remotion Programmatic Video Engine untuk render frame-by-frame 1080x1920 Full HD',
      'Desain UI Cyber Dark Modern dengan dukungan penuh Desktop & PWA Mobile'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/copilot-tiktok-ai-video-creator',
    prd: {
      philosophy: 'Pembuatan konten video pendek vertikal (9:16) untuk TikTok, Reels, dan Shorts menuntut ritme produksi yang konsisten dan penceritaan terstruktur. Co-Pilot TikTok dirancang untuk menjembatani ide mentah kreator menjadi video siap tayang melalui perencana naskah 5-scene otomatis, integrasi Google Gemini API untuk prompt visual & narasi, serta pipeline render programmatic berbasis Remotion.',
      targetSLA: 'Siklus perancangan naskah 5 scene lengkap dengan prompt visual dalam waktu < 30 detik.',
      problemStatements: [
        {
          title: 'Creative Burnout & Waktu Riset Konten',
          desc: 'Kreator video pendek menghabiskan 3-5 jam hanya untuk merumuskan hook, narasi per scene, dan prompt visual secara manual.',
          icon: 'fa-solid fa-hourglass-half',
          badge: 'Efisiensi Kreator'
        },
        {
          title: 'Inkonsistensi Struktur Penceritaan Vertikal',
          desc: 'Video sering kehilangan retensi penonton di 3 detik pertama karena ketiadaan format standar (Hook, Masalah, Penjelasan, Solusi, Call to Action).',
          icon: 'fa-solid fa-chart-line-down',
          badge: 'Retensi Penonton'
        },
        {
          title: 'Rendering Manual yang Memakan Waktu',
          desc: 'Proses editing konvensional memerlukan penataan layer teks, audio narasi, dan aset visual berulang-ulang untuk format 9:16 Full HD (1080x1920).',
          icon: 'fa-solid fa-film',
          badge: 'Otomasi Render'
        }
      ],
      userRoles: [
        {
          role: 'Content Creator / Video Producer',
          badge: 'Kreator Konten',
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
          tasks: [
            'Merumuskan topik video dan memilih persona gaya penceritaan naskah.',
            'Meninjau dan mengedit naskah dialog 5 babak di desktop planner atau mobile PWA.',
            'Memicu render programmatic Remotion dan mengunduh berkas video MP4 Full HD.'
          ]
        },
        {
          role: 'AI Prompt Engineer',
          badge: 'Spesialis Prompt',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Mengoptimalkan struktur prompt visual Gemini untuk gaya Cinematic / Cyber Dark.',
            'Menyesuaikan parameter temperatur kreativitas dan token output AI.',
            'Mengatur deskripsi pencahayaan, rasio 9:16, dan gaya estetika visual.'
          ]
        },
        {
          role: 'Social Media Strategist',
          badge: 'Analisis Audiens',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Menganalisis efektivitas hook 3 detik pertama untuk retensi audiens TikTok.',
            'Memastikan ketepatan penempatan subtitle agar tidak tertutup UI tombol TikTok.',
            'Mengevaluasi rasio durasi total video terhadap algoritma distribusi FYP.'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Alur Perencanaan Naskah & Generasi AI Gemini (5 Scene)',
      primaryBadge: 'AI Prompt Pipeline',
      primaryIcon: 'fa-solid fa-wand-magic-sparkles',
      primaryColor: 'bg-[#FE2C55]',
      primaryStepColor: 'text-[#FE2C55] bg-rose-50',
      primarySteps: [
        {
          step: '01',
          name: 'Input Tema & Persona',
          desc: 'Kreator memasukkan topik bahasan dan memilih tone bahasa (edukatif, storytelling, atau kontroversial).'
        },
        {
          step: '02',
          name: 'Prompt Center Gemini API',
          desc: 'Sistem memanggil Google Gemini untuk menguraikan tema ke dalam struktur baku 5 scene (Hook, Problem, Deep Dive, Climax, CTA).'
        },
        {
          step: '03',
          name: 'Visual & Audio Prompting',
          desc: 'Ekstraksi otomatis kata kunci visual resolusi tinggi dan perkiraan timing pembacaan narasi suara per scene.'
        },
        {
          step: '04',
          name: 'Editor Naskah Interaktif',
          desc: 'Kreator dapat mengubah teks dialog, menyesuaikan durasi detik tiap scene, dan melakukan preview live.'
        },
        {
          step: '05',
          name: 'Sinkronisasi Timeline State',
          desc: 'Naskah final disimpan ke state engine siap untuk disuntikkan ke pipeline render video Remotion.'
        }
      ],
      secondaryTitle: 'Pipeline Render Programmatic Video Vertikal 9:16 (Remotion)',
      secondaryBadge: 'Programmatic Video Engine',
      secondaryIcon: 'fa-solid fa-video',
      secondaryColor: 'bg-purple-600',
      secondaryStepColor: 'text-purple-700 bg-purple-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Komposisi Kanvas 9:16',
          desc: 'Remotion merakit kanvas vertikal 1080x1920 Full HD dengan aspect ratio 9:16 standar TikTok/Reels.'
        },
        {
          step: '02',
          name: 'Animasi Teks & Subtitle',
          desc: 'Penerapan transisi smooth spring dynamic untuk hook judul dan teks subtitle berjalan.'
        },
        {
          step: '03',
          name: 'Sinkronisasi Audio & BGM',
          desc: 'Penggabungan narasi audio AI dengan musik latar bebas royalti pada trek multitrack.'
        },
        {
          step: '04',
          name: 'Ekspor MP4 Kualitas Studio',
          desc: 'Rendering frame-by-frame menjadi file MP4 berstandar kompresi tinggi siap upload.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Frontend Script Planner (React 18 & Vite)',
          desc: 'Antarmuka responsif Cyber Dark (#FE2C55 & #25F4EE) dengan editor timeline multi-scene interaktif.'
        },
        {
          layer: 'Layer 2: AI Orchestrator (Google Gemini 1.5 Flash API)',
          desc: 'Handler prompt terstruktur menghasilkan output JSON skenario 5 babak presisi dan konsisten.'
        },
        {
          layer: 'Layer 3: Video Timeline Engine (Remotion Core)',
          desc: 'React-based programmatic video composition engine mengatur keyframe animasi dan layering visual 60fps.'
        },
        {
          layer: 'Layer 4: Audio Synthesis & Subtitle Staging (Whisper / Web Speech)',
          desc: 'Ekstraksi cue timestamp audio untuk penempatan teks karaoke subtitle otomatis.'
        },
        {
          layer: 'Layer 5: Export & Asset Bundler (Node.js & FFmpeg)',
          desc: 'Bundling aset visual, audio, dan font ke format video vertikal Full HD (1080x1920).'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Desktop Script Planner (1440x900)',
        badge: 'Timeline Studio',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
        icon: 'fa-solid fa-table-columns',
        items: [
          'Visualisasi Timeline 5 Babak: Hook (0-3s), Problem (3-15s), Deep Dive (15-40s), Climax (40-50s), CTA (50-60s).',
          'Kalkulator Durasi Otomatis: Estimasi kata per menit (WPM) untuk memastikan pacing video tidak terlalu cepat/lambat.',
          'Live Preview Scene: Tampilan simulasi layar HP real-time saat naskah diketik di editor.',
          'Ekspor Naskah & Clipboard: Salin format skrip siap baca untuk teleprompter atau rekaman suara.'
        ]
      },
      {
        module: 'AI Prompt Center (Google Gemini API)',
        badge: 'Generative AI',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-brain',
        items: [
          'Generator Prompt Gambar 9:16: Prompt visual kaya detail dengan gaya Cyber Dark, Neon Accent, dan Fotorealistik.',
          'Generator Hook Bertenaga Tinggi: 10 variasi kalimat pembuka provokatif dan memancing rasa penasaran audiens.',
          'Preset Kategori Konten: Template khusus untuk Finansial, Teknologi, Edukasi Coding, dan Lifestyle.',
          'Manajemen Kunci API Privat: Konfigurasi API Key pengguna tersimpan aman di Local Storage lokal.'
        ]
      },
      {
        module: 'Mobile Viewport PWA (412x915)',
        badge: 'Mobile First',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-mobile-screen',
        items: [
          'Navigasi Responsif Jempol: Akses cepat ke 5 babak naskah langsung dari layar smartphone.',
          'Input Cepat di Lapangan: Perbarui ide konten saat di perjalanan tanpa perlu membuka laptop.',
          'Dukungan Layar Penuh PWA: Instalasi web app ke homescreen smartphone tanpa bilah browser.',
          'Optimasi Konsumsi Memori: Arsitektur ringan yang hemat baterai saat proses preview naskah.'
        ]
      },
      {
        module: 'Modal Dialog Edit Naskah & Remotion Config',
        badge: 'Fine-Tuning',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-sliders',
        items: [
          'Pengaturan Parameter Kreativitas: Penggeser temperatur AI untuk variasi ide liar vs naskah formal.',
          'Manajemen Suara Narasi: Pilihan kecepatan membaca 0.75x hingga 1.5x untuk video ritme cepat.',
          'Preset Warna Branding: Penyesuaian skema warna teks hook dan subtitle agar senada dengan identitas channel.',
          'Format Siap Render: Ekspor konfigurasi JSON naskah yang kompatibel penuh dengan Remotion CLI.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Frontend & UI Engineering',
        icon: 'fa-solid fa-laptop-code',
        color: 'text-rose-600',
        items: [
          { name: 'React 18', role: 'State management deklaratif untuk timeline scene dan live text binding.' },
          { name: 'Vite 5', role: 'Build tool kilat dengan Hot Module Replacement (HMR) untuk iterasi desain cepat.' },
          { name: 'Tailwind CSS', role: 'Styling tema Cyber Dark Modern (#FE2C55, #25F4EE, slate-950).' },
          { name: 'Lucide React', role: 'Ikonografi modern dan konsisten untuk kontrol media dan timeline.' }
        ]
      },
      {
        category: 'AI & Generative Language Model',
        icon: 'fa-solid fa-brain',
        color: 'text-purple-600',
        items: [
          { name: 'Google Gemini 1.5 Flash', role: 'Eksekusi inferensi naskah multi-scene dan prompt visual berlatensi rendah.' },
          { name: 'Structured JSON Schemas', role: 'Format pemaksaan skema respons Zod agar output AI selalu konsisten 5 babak.' },
          { name: 'Prompt Engineering Templates', role: 'Formula prompt hook 3 detik teruji untuk retensi video vertikal tinggi.' }
        ]
      },
      {
        category: 'Video Programmatic Composition',
        icon: 'fa-solid fa-film',
        color: 'text-indigo-600',
        items: [
          { name: 'Remotion Core', role: 'Pemrograman video berbasis React komponen dengan kontrol frame demi frame.' },
          { name: 'Spring Animations', role: 'Fisika gerakan teks dan transisi scene yang luwes tanpa kaku.' },
          { name: 'Canvas 2D Text Sync', role: 'Render teks resolusi tinggi 1080x1920 tanpa penurunan ketajaman font.' }
        ]
      },
      {
        category: 'Audio & Subtitle Processing',
        icon: 'fa-solid fa-waveform',
        color: 'text-amber-600',
        items: [
          { name: 'Whisper CPP / Web Speech', role: 'Penyelarasan cue transkrip terhadap narasi suara audio.' },
          { name: 'Multi-Track Audio Mixing', role: 'Penggabungan suara vokal dubbing dengan background music otomatis.' }
        ]
      },
      {
        category: 'Runtime & Build Tools',
        icon: 'fa-solid fa-gears',
        color: 'text-emerald-600',
        items: [
          { name: 'Node.js 20 LTS', role: 'Runtime environment untuk automasi script dan render pipeline.' },
          { name: 'FFmpeg Media Engine', role: 'Encoding berkas video akhir ke format MP4 H.264 standar web.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema State Store & Pipeline Timeline Skenario',
      badge: 'Remotion Core State',
      description: 'Struktur data reaktif JSON untuk pengelolaan naskah 5 babak, aset prompt visual, dan sinkronisasi audio:',
      tables: [
        { name: '1. scene_scripts (6 Kolom)', fields: 'scene_id, scene_type (Hook/Problem/Climax/CTA), narrative_text, target_duration_sec, prompt_visual, bg_color' },
        { name: '2. prompt_assets (5 Kolom)', fields: 'prompt_id, scene_id, gemini_prompt_text, visual_aspect_ratio (9:16), generated_image_url' },
        { name: '3. audio_sync (5 Kolom)', fields: 'audio_id, voice_style, speed_rate, transcript_cues, audio_blob_url' },
        { name: '4. video_meta (6 Kolom)', fields: 'project_id, title, resolution (1080x1920), fps (30fps), render_status, export_path' }
      ]
    }
  },
  {
    id: 'my-finance',
    filterCategories: ['fullstack', 'fintech'],
    verifiedBadge: 'Offline-First PWA',
    verifiedIcon: 'fa-solid fa-wallet text-emerald-700',
    prdTabLabel: 'PRD & Arsitektur PWA',
    title: 'BigBoz — Dashboard Keuangan Pribadi & PWA Finansial Cerdas',
    subtitle: 'Sistem Manajemen Arus Kas, Pelacak Cicilan & Edukasi Finansial',
    category: 'Full Stack Fintech & PWA',
    badge: 'Flagship PWA App',
    badgeColor: 'bg-emerald-600 text-white',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 right-6 w-28 h-5 rotate-2',
    previewImage: '/assets/projects/myfinance-home-web.webp',
    screenshots: [
      { id: 'fin-1', label: 'Dashboard Utama', url: '/assets/projects/myfinance-home-web.webp', desc: 'Beranda finansial interaktif bertema Cinematic Dark Mode dengan metrik arus kas', type: 'desktop' },
      { id: 'fin-2', label: 'Grafik 3D & Donut', url: '/assets/projects/myfinance-charts-web.webp', desc: 'Visualisasi analitik pengeluaran harian, proporsi kategori, dan hari terboros', type: 'desktop' },
      { id: 'fin-3', label: 'Riwayat Transaksi', url: '/assets/projects/myfinance-history-web.webp', desc: 'Log book transaksi cerdas dengan filter kategori, tanggal, dan bukti transaksi', type: 'desktop' },
      { id: 'fin-4', label: 'Target Tabungan (Goals)', url: '/assets/projects/myfinance-goals-web.webp', desc: 'Pelacak target tabungan impian dengan progress bar dan estimasi capaian', type: 'desktop' },
      { id: 'fin-5', label: 'Mobile PWA Viewport', url: '/assets/projects/myfinance-home-mobile.webp', desc: 'Tampilan aplikasi mobile PWA dengan navigasi jempol dan input cepat', type: 'mobile' }
    ],
    tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'Dexie IndexedDB', 'Recharts', 'Web Speech API', 'Vite'],
    description: 'Aplikasi web modern, mobile-first, dan pendamping finansial cerdas (Catatan Uangku). Dilengkapi Dual Theme (Cinematic Dark & Clean Light), visualisasi analitik 3D Donut Chart, pelacakan rasio Debt-to-Income (DTI), pengingat jatuh tempo cicilan, input suara bahasa Indonesia via Web Speech API, dan sinkronisasi cloud Google Sheets.',
    highlights: [
      'Dual Theme System: Cinematic Slate Dark Mode & Modern Light Mode',
      'Debt & Installment Tracker dengan kalkulator DTI & simulasi pelunasan cepat',
      'Input suara otomatis (Web Speech API id-ID) untuk mencatat pengeluaran instan',
      'Database lokal offline-first (Dexie IndexedDB) dengan ekspor laporan PDF formal'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/my-finance-tracker',
    prd: {
      philosophy: 'Manajemen keuangan pribadi sering kali gagal bukan karena rumitnya rumus, melainkan karena tingginya gesekan saat mencatat pengeluaran harian. BigBoz dirancang dengan filosofi Zero-Friction Tracking: mendukung input suara instan Bahasa Indonesia via Web Speech API, bekerja offline-first via Dexie IndexedDB, serta memberikan edukasi kesehatan finansial melalui metrik Debt-to-Income (DTI) dan visualisasi 3D.',
      targetSLA: 'Pencatatan transaksi instan di bawah 3 detik via input suara atau tap cepat mobile PWA.',
      problemStatements: [
        {
          title: 'Tingginya Gesekan Pencatatan Manual',
          desc: 'Pengguna malas mengetik angka dan kategori satu per satu saat di kasir atau perjalanan, berujung lupa mencatat pengeluaran harian.',
          icon: 'fa-solid fa-keyboard',
          badge: 'Zero-Friction UX'
        },
        {
          title: 'Ketergantungan Sinyal Internet',
          desc: 'Aplikasi pencatatan berbasis cloud murni sering lambat atau gagal dibuka saat pengguna berada di basement parkir atau area minim sinyal.',
          icon: 'fa-solid fa-wifi',
          badge: 'Offline-First'
        },
        {
          title: 'Blindspot Beban Utang & Cicilan (DTI)',
          desc: 'Banyak orang tidak sadar rasio utang mereka telah melebihi batas aman (30-35% penghasilan), memicu krisis arus kas bulanan.',
          icon: 'fa-solid fa-scale-unbalanced',
          badge: 'Kesehatan Finansial'
        }
      ],
      userRoles: [
        {
          role: 'Personal User (Pemilik Anggaran)',
          badge: 'Pengguna Utama',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          tasks: [
            'Mencatat pengeluaran harian via input suara instan bahasa Indonesia.',
            'Mengawasi sisa kuota amplop pos anggaran (Kebutuhan, Keinginan, Tabungan).',
            'Memantau progress target tabungan impian dengan estimasi tanggal tercapai.'
          ]
        },
        {
          role: 'Financial Analyst / Perencana',
          badge: 'Perencana Finansial',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Mengevaluasi rasio Debt-to-Income (DTI) dan beban bunga pinjaman.',
            'Menganalisis tren hari terboros mingguan untuk efisiensi gaya hidup.',
            'Merancang strategi pelunasan utang tercepat (Debt Snowball vs Avalanche).'
          ]
        },
        {
          role: 'Auditor Pribadi / Keluarga',
          badge: 'Audit & Laporan',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Mengekspor rekapitulasi laporan bulanan dalam format PDF formal.',
            'Menyinkronkan data keuangan ke cloud spreadsheet Google Sheets keluarga.',
            'Melakukan pencocokan bukti transfer/struk belanja dengan log transaksi.'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Alur Input Suara & Pengkategorian Cerdas (Web Speech API)',
      primaryBadge: 'Zero-Friction Voice',
      primaryIcon: 'fa-solid fa-microphone-lines',
      primaryColor: 'bg-emerald-600',
      primaryStepColor: 'text-emerald-700 bg-emerald-100',
      primarySteps: [
        {
          step: '01',
          name: 'Aktivasi Voice Mic',
          desc: 'Pengguna mengetuk tombol mic mengaktifkan Web Speech API pengenalan suara bahasa Indonesia (id-ID).'
        },
        {
          step: '02',
          name: 'Natural Language Parsing',
          desc: 'Parser mengenali nominal uang dan entitas belanja (contoh: "Beli bensin 50 ribu").'
        },
        {
          step: '03',
          name: 'Auto-Mapping Kategori',
          desc: 'Mesin aturan otomatis memetakan transaksi ke pos anggaran "Transportasi" dan nominal "Rp 50.000".'
        },
        {
          step: '04',
          name: 'Local Commit (IndexedDB)',
          desc: 'Data tersimpan secara instan di Dexie IndexedDB lokal tanpa jeda tunggu jaringan (<10ms).'
        },
        {
          step: '05',
          name: 'Update Analitik Realtime',
          desc: 'Grafik pengeluaran dan kuota anggaran harian langsung diperbarui secara realtime di layar.'
        }
      ],
      secondaryTitle: 'Alur Pelacak Cicilan & Kalkulasi Rasio Debt-to-Income (DTI)',
      secondaryBadge: 'Fintech Analytics',
      secondaryIcon: 'fa-solid fa-calculator',
      secondaryColor: 'bg-blue-600',
      secondaryStepColor: 'text-blue-700 bg-blue-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Registrasi Cicilan',
          desc: 'Input data pinjaman, suku bunga, tenor bulan, dan tanggal jatuh tempo bulanan.'
        },
        {
          step: '02',
          name: 'Amortisasi & Pengingat',
          desc: 'Kalkulasi sisa pokok hutang dan jadwal jatuh tempo dengan indikator warna status aman/waspada.'
        },
        {
          step: '03',
          name: 'Kalkulasi Rasio DTI',
          desc: 'Sistem membagi total cicilan bulanan terhadap total pendapatan bersih (Batas Sehat: <35%).'
        },
        {
          step: '04',
          name: 'Ekspor Laporan PDF',
          desc: 'Pembuatan lembar ringkasan kesehatan finansial formal siap unduh atau cetak via jsPDF.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Progressive Web App Shell (React 18 & Vite)',
          desc: 'PWA dapat di-install di Android & iOS dengan Service Worker caching untuk akses instan.'
        },
        {
          layer: 'Layer 2: Dual Theme UI System (Tailwind CSS)',
          desc: 'Cinematic Slate Dark Mode (#0B0F17) dan Modern Clean Light Mode dengan kontras tajam.'
        },
        {
          layer: 'Layer 3: Natural Voice Processor (Web Speech API)',
          desc: 'Speech-to-Text bahasa Indonesia dengan parsing regex nominal, angka, & kata kunci belanja.'
        },
        {
          layer: 'Layer 4: Local Storage Engine (Dexie.js IndexedDB)',
          desc: 'Database terstruktur client-side dengan performa query cepat dan indeks multikey tanpa server.'
        },
        {
          layer: 'Layer 5: Cloud Sync & Export Gateway (Google Sheets & jsPDF)',
          desc: 'Sinkronisasi data opsional ke spreadsheet cloud dan generator PDF formal berstandar akuntansi.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Dashboard Finansial & Arus Kas',
        badge: 'Cash Flow Core',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-wallet',
        items: [
          '4 Kartu Metrik Finansial: Total Saldo Aktif, Pemasukan Bulan Ini, Pengeluaran Bulan Ini, dan Rasio Tabungan.',
          'Input Suara Bahasa Indonesia: Rekam pengeluaran dalam 2 detik menggunakan suara via Web Speech API.',
          'Dual Theme System: Cinematic Dark Mode untuk malam hari dan Clean Light Mode untuk siang hari.',
          'Offline-First Guaranteed: Tetap berfungsi 100% normal tanpa jaringan internet di basement/area pelosok.'
        ]
      },
      {
        module: 'Visualisasi Analitik 3D & Donut Chart',
        badge: 'Visual Analytics',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-chart-pie',
        items: [
          '3D Donut Chart Proporsi Pos: Pembagian otomatis ke pos Kebutuhan Pokok, Keinginan, dan Tabungan.',
          'Analitik Hari Terboros: Grafik batang mingguan yang menyorot hari dengan konsumsi pengeluaran tertinggi.',
          'Tren Pengeluaran 30 Hari: Visualisasi garis fluktuasi pengeluaran harian terhadap batas aman harian.',
          'Tooltip Interaktif: Detail pengeluaran per kategori yang muncul halus saat kursor mengarah ke grafik.'
        ]
      },
      {
        module: 'Riwayat Logbook & Smart Search',
        badge: 'Transaction Book',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-clock-rotate-left',
        items: [
          'Pencarian Cepat & Filter Multi-Kategori: Cari transaksi berdasarkan nama toko, nominal, atau metode bayar.',
          'Lampiran Bukti Transaksi: Simpan struk belanja atau bukti transfer langsung ke IndexedDB lokal.',
          'Kategori Kustom Dinamis: Tambahkan kategori pengeluaran dan warna ikon sesuai kebutuhan pribadi.',
          'Ekspor PDF Laporan Bulanan: Unduh laporan rekapitulasi keuangan formal berstandar akuntansi rapi.'
        ]
      },
      {
        module: 'Pelacak Utang, Cicilan (DTI) & Target Tabungan',
        badge: 'Debt & Goals',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-bullseye',
        items: [
          'Debt-to-Income (DTI) Calculator: Deteksi kesehatan finansial dengan rambu batas aman cicilan <35%.',
          'Pengingat Jatuh Tempo: Status visual sisa hari pembayaran cicilan agar tidak terkena denda keterlambatan.',
          'Target Tabungan Impian: Progress bar tabungan dengan kalkulasi sisa dana dan estimasi bulan tercapai.',
          'Sinkronisasi Google Sheets: Cadangkan seluruh histori data transaksi ke spreadsheet Google pengguna.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Frontend & PWA Engineering',
        icon: 'fa-solid fa-laptop-code',
        color: 'text-emerald-600',
        items: [
          { name: 'React 18', role: 'Arsitektur komponen modular dengan hooks kustom untuk state keuangan reaktif.' },
          { name: 'TypeScript', role: 'Keamanan tipe data moneter (handling desimal dan kalkulasi saldo tanpa rounding error).' },
          { name: 'Tailwind CSS', role: 'Styling responsif mobile-first dengan tema ganda Slate Dark dan Clean Light.' },
          { name: 'Service Worker PWA', role: 'Instalasi aplikasi di layar utama HP dengan caching aset offline-first.' }
        ]
      },
      {
        category: 'Client Database & Offline Storage',
        icon: 'fa-solid fa-database',
        color: 'text-blue-600',
        items: [
          { name: 'Dexie.js (IndexedDB)', role: 'Penyimpanan lokal terindeks berkapasitas besar tanpa batasan 5MB LocalStorage.' },
          { name: 'Reactive Live Queries', role: 'Pembaruan UI otomatis seketika data transaksi baru dimasukkan ke database.' },
          { name: 'Index Compounds', role: 'Pencarian cepat multi-indeks berdasarkan tanggal, kategori, dan metode bayar.' }
        ]
      },
      {
        category: 'Data Visualization & Charts',
        icon: 'fa-solid fa-chart-line',
        color: 'text-purple-600',
        items: [
          { name: 'Recharts / Chart.js', role: 'Rendering grafik donat 3D interaktif dan diagram batang tren pengeluaran.' },
          { name: 'Framer Motion', role: 'Animasi transisi halus saat membuka modal transaksi dan pergantian tab.' }
        ]
      },
      {
        category: 'Voice Input & Audio Processing',
        icon: 'fa-solid fa-microphone',
        color: 'text-rose-600',
        items: [
          { name: 'Web Speech API', role: 'Pengenalan suara native browser Bahasa Indonesia (id-ID) tanpa biaya API tambahan.' },
          { name: 'Regex Token Parser', role: 'Pemisahan nominal uang, nama entitas barang, dan kategori dari rekaman suara.' }
        ]
      },
      {
        category: 'Export & Cloud Integration',
        icon: 'fa-solid fa-cloud-arrow-up',
        color: 'text-amber-600',
        items: [
          { name: 'jsPDF & AutoTable', role: 'Penyusunan dokumen laporan PDF formal siap cetak langsung di peramban.' },
          { name: 'Google Sheets API', role: 'Sinkronisasi data terenkripsi ke spreadsheet Google pengguna untuk backup.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Database Client-Side (Dexie.js IndexedDB)',
      badge: 'Offline-First Storage',
      description: 'Database relasional client-side berbasis IndexedDB dengan indeks multikey untuk performa analitik instan:',
      tables: [
        { name: '1. transactions (7 Kolom)', fields: 'id (++id), date, category_id, amount, note, receipt_image_url, payment_method' },
        { name: '2. budgets (5 Kolom)', fields: 'category_id, name, allocated_amount, spent_amount, period_month' },
        { name: '3. debt_installments (8 Kolom)', fields: 'id, lender_name, total_debt, monthly_installment, due_date, interest_rate, remaining_tenor, status' },
        { name: '4. savings_goals (6 Kolom)', fields: 'goal_id, title, target_amount, current_amount, deadline_date, icon' }
      ]
    }
  },
  {
    id: 'tiktok-live-printer',
    filterCategories: ['fullstack', 'creative'],
    verifiedBadge: 'Real-Time WebSocket',
    verifiedIcon: 'fa-solid fa-print text-rose-700',
    prdTabLabel: 'PRD & Stream Engine',
    title: 'TikTok Live Interactive Photo Printer & AI Rating (v6.2)',
    subtitle: 'Real-Time Stream Overlay, Mechanical Print Simulation & Host Control Center via WebSocket',
    category: 'Full Stack & Live Stream IoT',
    badge: 'Interactive Stream',
    badgeColor: 'bg-rose-600 text-white',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 left-6 w-28 h-5 -rotate-2',
    previewImage: '/assets/projects/tiktok-printer-stream-web.webp',
    screenshots: [
      { id: 'ttprint-1', label: 'Layar Stream Cetak Aktif', url: '/assets/projects/tiktok-printer-stream-web.webp', desc: 'Layar OBS Overlay 9:16 dengan head printer gerak bolak-balik mencetak foto live dan rating aura', type: 'desktop' },
      { id: 'ttprint-2', label: 'Dashboard Kontrol Host', url: '/assets/projects/tiktok-printer-control-web.webp', desc: 'Panel kontrol host untuk koneksi live TikTok, sistem gift pancingan otomatis, dan monitor gift', type: 'desktop' },
      { id: 'ttprint-3', label: 'Galeri 50 Profil & Filter Bot', url: '/assets/projects/tiktok-printer-gallery-web.webp', desc: 'Monitor pemisah gift penonton asli vs bot otomatis dengan 50 profil lokal simulator', type: 'desktop' },
      { id: 'ttprint-4', label: 'Layar Stream Mobile', url: '/assets/projects/tiktok-printer-mobile-standby.webp', desc: 'Tampilan standby di HP dengan radar penonton live dan papan peringkat Top 1-5 Sultan', type: 'mobile' },
      { id: 'ttprint-5', label: 'Cetak Jumbo Full Kertas', url: '/assets/projects/tiktok-printer-mobile-print.webp', desc: 'Mode cetak jumbo untuk gift sultan dengan skor rating 100% dan efek kilau visual', type: 'mobile' },
      { id: 'ttprint-6', label: 'Kontrol Host di Mobile', url: '/assets/projects/tiktok-printer-mobile-control.webp', desc: 'Dashboard operasional responsif di smartphone untuk kendali jarak jauh tanpa laptop', type: 'mobile' }
    ],
    tech: ['Node.js', 'Express', 'WebSocket', 'TikTok-Live-Connector', 'HTML5 Canvas', 'Tailwind CSS'],
    description: 'Aplikasi interaktif live streaming TikTok yang secara otomatis mendeteksi gift penonton (Mawar, Donat, Mahkota) secara real-time via WebSocket, mengunduh foto profil mereka, dan mencetaknya secara virtual dengan simulasi animasi head printer mekanikal, efek suara, sistem anti-bot, serta leaderboard Top 1-5 Sultan.',
    highlights: [
      'Integrasi real-time TikTok Live Connector via WebSocket tanpa jeda koneksi',
      '3 Mode Cetak Dinamis: Foto Kecil Polaroid, Sedang VIP, dan Jumbo Full Kertas',
      'Sistem filter pintar pemisah gift penonton asli vs bot/fake gift otomatis',
      'Dual interface: OBS Stream Overlay 9:16 dan Dashboard Kontrol Host 2-Kolom'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/tiktok-live-interactive-photo-printer',
    prd: {
      philosophy: 'Interaksi live streaming modern membutuhkan imbalan visual langsung (instant gamification) agar penonton terdorong memberikan gift. TikTok Live Interactive Photo Printer mengubah setiap gift penonton (Mawar, Donat, Mahkota) menjadi aksi mekanikal real-time: mengunduh avatar penonton, mensimulasikan cetak foto fisik dengan suara printer dot-matrix asli, dan memberikan skor rating aura 1-100%.',
      targetSLA: 'Latensi deteksi gift hingga mulai mencetak di layar OBS kurang dari 500 milidetik.',
      problemStatements: [
        {
          title: 'Rendahnya Keterlibatan & Monotoni Stream',
          desc: 'Host streaming kesulitan memberikan apresiasi visual langsung kepada ratusan penonton yang mengirimkan gift secara bersamaan.',
          icon: 'fa-solid fa-gamepad',
          badge: 'Stream Gamification'
        },
        {
          title: 'Serangan Fake Gift & Bot Spam',
          desc: 'Banyak akun bot di TikTok Live yang mengirimkan spam komentar dan trigger palsu yang mengacaukan perhitungan gift donatur asli.',
          icon: 'fa-solid fa-robot',
          badge: 'Anti-Bot Filter'
        },
        {
          title: 'Keterbatasan Kendali di Depan Kamera',
          desc: 'Host yang berdiri di depan kamera kesulitan mengoperasikan laptop OBS, membutuhkan remote control responsif via smartphone.',
          icon: 'fa-solid fa-mobile-screen-button',
          badge: 'Remote Mobile'
        }
      ],
      userRoles: [
        {
          role: 'Live Stream Host',
          badge: 'Pengisi Acara',
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
          tasks: [
            'Menghibur penonton dan mengajak donasi gift untuk mencetak foto.',
            'Membaca hasil skor rating aura wajah yang tercetak di layar kanvas.',
            'Mengapresiasi penonton donatur terbesar yang memuncaki Top Sultan.'
          ]
        },
        {
          role: 'Stream Co-Host / Operator',
          badge: 'Operator Kontrol',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Menghubungkan room ID TikTok live via dashboard kontrol host.',
            'Menyuntikkan gift pancingan simulator untuk menstimulasi penonton.',
            'Mengatur volume efek suara printer mekanikal dan membersihkan antrean.'
          ]
        },
        {
          role: 'Audience / Donatur (Sultan)',
          badge: 'Penonton Live',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          tasks: [
            'Mengirimkan gift TikTok (Mawar, Donat, Paus, Mahkota).',
            'Melihat foto profil terunduh dan tercetak secara real-time di layar.',
            'Memperoleh skor rating aura 100% dan gelar Top 1-5 Sultan room.'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Alur Deteksi Real-Time Gift & Unduh Avatar (WebSocket)',
      primaryBadge: 'Real-Time Event Loop',
      primaryIcon: 'fa-solid fa-satellite-dish',
      primaryColor: 'bg-rose-600',
      primaryStepColor: 'text-rose-700 bg-rose-50',
      primarySteps: [
        {
          step: '01',
          name: 'Handshake WebSocket TikTok',
          desc: 'Koneksi live room aktif mendengarkan event gift masuk via TikTok-Live-Connector.'
        },
        {
          step: '02',
          name: 'Filter Bot & Validasi Akun',
          desc: 'Sistem memverifikasi ID penonton dan memisahkan gift asli penonton dari bot spam simulasi.'
        },
        {
          step: '03',
          name: 'Download & Cache Avatar',
          desc: 'Mengunduh foto profil resolusi tinggi penonton donatur secara asynchronous ke memori server.'
        },
        {
          step: '04',
          name: 'Antrean Prioritas (Queue)',
          desc: 'Gift tier tinggi (Mahkota, Kereta) otomatis melompati antrean untuk segera dicetak.'
        },
        {
          step: '05',
          name: 'Broadcast ke Layar OBS',
          desc: 'Server mengirim payload data penonton ke OBS Browser Source 9:16 dalam <50ms.'
        }
      ],
      secondaryTitle: 'Alur Simulasi Cetak Mekanikal & Scoring Rating Aura',
      secondaryBadge: 'Interactive Canvas Print',
      secondaryIcon: 'fa-solid fa-print',
      secondaryColor: 'bg-purple-600',
      secondaryStepColor: 'text-purple-700 bg-purple-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Animasi Print Head',
          desc: 'Kepala printer mekanikal bergerak horizontal bolak-balik di atas kanvas kertas foto.'
        },
        {
          step: '02',
          name: 'Sinkronisasi Audio Mekanikal',
          desc: 'Memutar efek suara printer jarum mekanikal (dot-matrix sound) selaras dengan gerakan print head.'
        },
        {
          step: '03',
          name: 'Kalkulasi Rating Aura',
          desc: 'Menghitung skor aura wajah (skor sultan otomatis 100% dengan partikel kilau emas).'
        },
        {
          step: '04',
          name: 'Kertas Keluar & Leaderboard',
          desc: 'Kertas foto terjatuh ke baki display dan nama donatur masuk ke Top 5 Sultan live room.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Ingest WebSocket Layer (Node.js & TikTok-Live-Connector)',
          desc: 'Membaca stream event data gift, komentar, dan like TikTok Live secara non-blocking.'
        },
        {
          layer: 'Layer 2: Event Queue & Anti-Bot Engine',
          desc: 'Buffer antrean pengunduhan avatar dengan rate limiter dan validasi keaslian donatur.'
        },
        {
          layer: 'Layer 3: Canvas 2D Mechanical Animation (HTML5 Canvas)',
          desc: 'Render frame pergerakan print head dan efek kertas foto terisi pixel per pixel pada 60fps.'
        },
        {
          layer: 'Layer 4: Real-Time Broadcast Server (Express & WebSocket WS)',
          desc: 'Sinkronisasi status antara Layar OBS PC dan Dashboard Kontrol HP tanpa delay jaringan.'
        },
        {
          layer: 'Layer 5: Sound Engine (Web Audio API)',
          desc: 'Pengatur multi-channel audio efek suara printer, lonceng gift, dan suara sorak penonton.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Layar Stream OBS Overlay (9:16 Vertikal)',
        badge: 'Stream Overlay',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
        icon: 'fa-solid fa-display',
        items: [
          'Animasi Print Head Mekanikal: Gerakan kepala printer horizontal bolak-balik di kanvas kertas foto.',
          'Efek Kertas Keluar Realistis: Lembaran kertas foto turun bertahap dengan bayangan 3D realistis.',
          'Sistem Rating Aura 1-100%: Skor aura wajah interaktif lengkap dengan badge emoji dan suara reaksi.',
          'Papan Top 1-5 Sultan: Leaderboard berjalan donatur terbesar dengan mahkota emas menyala.'
        ]
      },
      {
        module: 'Dashboard Kontrol Host 2-Kolom',
        badge: 'Host Control',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-gamepad',
        items: [
          'Koneksi Sekali Klik: Cukup masukkan username TikTok host tanpa perlu token API rumit.',
          'Gift Injector Pancingan: Simulasi trigger gift buatan untuk memancing penonton mulai memberi gift.',
          'Monitor Transaksi Real-Time: Rekapitulasi jumlah diamond terkumpul dan daftar nama penyumbang.',
          'Pengatur Volume FX Audio: Kontrol intensitas suara printer jarum, lonceng, dan fanfare kemenangan.'
        ]
      },
      {
        module: 'Sistem Filter Bot & Galeri 50 Profil',
        badge: 'Anti-Bot Security',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-shield-virus',
        items: [
          'Pemisah Akun Asli vs Bot: Mendeteksi dan memblokir bot spam yang mencoba memicu cetak palsu.',
          '50 Profil Simulasi Lokal: Bank profil cadangan untuk pengujian gladi bersih sebelum sesi live dimulai.',
          'Penyimpanan Cache Avatar: Caching gambar profil di memori RAM lokal untuk menghemat kuota internet.',
          'Anti-Duplicate Protection: Mencegah cetak ganda saat penonton melakukan spam gift dalam 1 detik.'
        ]
      },
      {
        module: 'Multi-Device Smartphone Control',
        badge: 'Remote Mobile',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-mobile-screen',
        items: [
          'Akses Jarak Jauh via IP Lokal: Kontrol aplikasi dari HP melalui jaringan Wi-Fi rumah yang sama.',
          'Tombol Darurat Bersihkan Antrean: Kosongkan antrean cetak seketika saat gift membludak.',
          'Pilihan 3 Mode Cetak Cepat: Ubah mode cetak Polaroid, VIP Sedang, atau Jumbo Kertas Penuh dalam satu tap.',
          'Indikator Ping Jaringan: Monitor stabilitas koneksi WebSocket antara HP host dan OBS studio.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Backend & WebSocket Ingest',
        icon: 'fa-solid fa-server',
        color: 'text-rose-600',
        items: [
          { name: 'Node.js LTS', role: 'Runtime asynchronous berkecepatan tinggi untuk menangani event stream padat.' },
          { name: 'Express.js', role: 'Web server ringan melayani assets overlay dan endpoint API remote control.' },
          { name: 'WebSocket (ws)', role: 'Protokol full-duplex dua arah menghubungkan backend, OBS, dan controller HP.' },
          { name: 'TikTok-Live-Connector', role: 'Library penghubung langsung ke TikTok Webcast WebSocket live chat.' }
        ]
      },
      {
        category: 'Overlay Graphic & Canvas Animation',
        icon: 'fa-solid fa-palette',
        color: 'text-purple-600',
        items: [
          { name: 'HTML5 Canvas 2D', role: 'Render animasi pergerakan print head dan efek rasterisasi gambar pixel per pixel.' },
          { name: 'CSS 3D Transforms', role: 'Efek perspektif kertas foto terjatuh ke baki display dengan bayangan halus.' },
          { name: 'Tailwind CSS', role: 'Penyusunan antarmuka dashboard kontrol host bertema Cyber Streamer.' }
        ]
      },
      {
        category: 'Audio Engineering & Sound FX',
        icon: 'fa-solid fa-volume-high',
        color: 'text-amber-600',
        items: [
          { name: 'Web Audio API', role: 'Pemutaran audio low-latency multi-track untuk efek suara printer mekanikal.' },
          { name: 'Audio Sprites', role: 'Bundling puluhan sound effect (ding, dot-matrix, cheering) dalam satu berkas efisien.' }
        ]
      },
      {
        category: 'Networking & Multi-Client Sync',
        icon: 'fa-solid fa-network-wired',
        color: 'text-blue-600',
        items: [
          { name: 'Localhost IP Binding', role: 'Akses instan dari HP controller di jaringan lokal tanpa perlu domain publik.' },
          { name: 'State Broadcast Engine', role: 'Sinkronisasi status real-time ke seluruh klien yang terhubung bersamaan.' }
        ]
      },
      {
        category: 'Quality & Simulator Testing',
        icon: 'fa-solid fa-vial',
        color: 'text-emerald-600',
        items: [
          { name: 'Mock Gift Generator', role: 'Simulator event gift acak untuk menguji batas performa render canvas.' },
          { name: 'Memory Leak Watchdog', role: 'Pembersihan memori avatar berkala agar server stabil streaming berjam-jam.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema In-Memory Event Cache & WebSocket State',
      badge: 'Real-Time Event Buffer',
      description: 'Manajemen buffer memori server berkecepatan tinggi untuk mitigasi spam dan antrean render cetak OBS:',
      tables: [
        { name: '1. gift_events (7 Kolom)', fields: 'event_id, timestamp, sender_uid, nickname, gift_name, diamond_value, is_verified' },
        { name: '2. audience_profiles (6 Kolom)', fields: 'uid, nickname, avatar_highres_url, total_diamonds_sent, aura_rating_score, tier_status' },
        { name: '3. print_queue (6 Kolom)', fields: 'queue_id, uid, print_mode (Polaroid/VIP/Jumbo), priority_level, render_status, printed_at' },
        { name: '4. sultan_leaderboard (5 Kolom)', fields: 'rank (1-5), uid, nickname, total_contributed, crown_animation_type' }
      ]
    }
  },
  {
    id: 'wedding-invitation',
    filterCategories: ['fullstack', 'creative'],
    verifiedBadge: 'Luxury 3D Web App',
    verifiedIcon: 'fa-solid fa-gem text-amber-700',
    prdTabLabel: 'PRD & Pengalaman Tamu',
    title: 'Undangan Pernikahan Digital Mewah — Tari & Erik',
    subtitle: 'Luxury 3D Accordion, Music Visualizer & Supabase Real-Time RSVP',
    category: 'Full Stack & Interactive Web',
    badge: 'Luxury Digital Web',
    badgeColor: 'bg-amber-600 text-white',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 right-6 w-28 h-5 rotate-2',
    previewImage: '/assets/projects/wedding-cover-web.webp',
    screenshots: [
      { id: 'wed-1', label: 'Sampul Mewah & Wax Seal', url: '/assets/projects/wedding-cover-web.webp', desc: 'Cover layar penuh 100dvh dengan royal wax seal, debu emas partikel, dan hitung mundur ganda WITA', type: 'desktop' },
      { id: 'wed-2', label: 'Profil Mempelai & Adat', url: '/assets/projects/wedding-mempelai-web.webp', desc: 'Kartu lengkung arch profil mempelai pria & wanita berlatar belah ketupat Bugis-Sumbawa', type: 'desktop' },
      { id: 'wed-3', label: 'Rangkaian Akad & Resepsi', url: '/assets/projects/wedding-acara-web.webp', desc: 'Jadwal resepsi lengkap dengan tombol unduh kalender .ics dan integrasi Google Maps Sumbawa', type: 'desktop' },
      { id: 'wed-4', label: 'Amplop Digital ATM Metalik', url: '/assets/projects/wedding-amplop-web.webp', desc: 'Desain kartu ATM perbankan metalik timbul dengan chip emas, salin nomor rekening, dan QRIS', type: 'desktop' },
      { id: 'wed-5', label: 'Generator Link Tamu Massal', url: '/assets/projects/wedding-generator-web.webp', desc: 'Panel aplikasi generator tautan khusus nama tamu dan format template WhatsApp sekali klik', type: 'desktop' },
      { id: 'wed-6', label: 'Buku Tamu & Ucapan Selamat', url: '/assets/projects/wedding-guestbook-web.webp', desc: 'Feed ucapan selamat real-time dengan form RSVP terintegrasi Supabase dan Google Sheets', type: 'desktop' },
      { id: 'wed-7', label: 'Tampilan Mobile Responsive', url: '/assets/projects/wedding-cover-mobile.webp', desc: 'Tampilan mobile-first yang sangat nyaman dan mewah saat dibuka di perangkat smartphone tamu', type: 'mobile' },
      { id: 'wed-8', label: 'RSVP & Buku Tamu Mobile', url: '/assets/projects/wedding-rsvp-mobile.webp', desc: 'Formulir RSVP real-time Supabase dan feed ucapan tamu di tampilan smartphone tamu undangan', type: 'mobile' }
    ],
    tech: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Web Audio API', 'Google Apps Script'],
    description: 'Website undangan pernikahan digital mewah mobile-first yang dirancang khusus dengan palet warna marun tua, emas bergradasi, dan ornamen adat. Dilengkapi simulasi 3D akordeon 4 panel interaktif yang dapat digeser dan di-zoom, musik latar otomatis dengan visualizer piringan hitam, kartu amplop digital metalik dengan chip timbul & QRIS, form RSVP real-time Supabase dengan confetti, serta generator link tamu massal.',
    highlights: [
      'Simulasi 3D Akordeon 4 Panel interaktif dengan preset Berdiri, Rapat, dan Datar',
      'Cover 100dvh dengan nama tamu dinamis URL (?to=...), segel lilin kerajaan & partikel emas',
      'Audio Visualizer piringan hitam dengan jeda otomatis saat ganti tab (Page Visibility API)',
      'Amplop digital metalik mewah dengan chip emas, copy nomor rekening & modal QRIS'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/undangan-pernikahan-digital-mewah',
    prd: {
      philosophy: 'Undangan pernikahan digital sering kali monoton dan sekadar halaman gulung biasa. Proyek Tari & Erik dirancang untuk memberikan sensasi membuka undangan fisik kerajaan yang megah: menggabungkan estetika adat Bugis-Sumbawa dengan teknologi interaktif modern seperti 3D Accordion Card 4-panel, segel lilin kerajaan (wax seal), pemutar musik piringan hitam, serta amplop digital perbankan metalik timbul dengan QRIS.',
      targetSLA: 'First Contentful Paint di bawah 1 detik dengan pemuatan aset audio dan ornamen emas halus.',
      problemStatements: [
        {
          title: 'Desain Undangan Digital yang Monoton',
          desc: 'Mayoritas undangan web sekadar template scroll panjang tanpa interaktivitas emosional bagi tamu terhormat.',
          icon: 'fa-solid fa-scroll',
          badge: 'Estetika Interaktif'
        },
        {
          title: 'Tamu Luar Kota Kesulitan Akses Rekening',
          desc: 'Rekening bank yang hanya berupa teks sering salah disalin oleh kerabat, serta ketiadaan opsi pembayaran instan QRIS.',
          icon: 'fa-solid fa-credit-card',
          badge: 'Akses Finansial'
        },
        {
          title: 'Penyebaran Tautan WhatsApp yang Lambat',
          desc: 'Calon pengantin kerepotan membuat ratusan tautan undangan dengan nama tamu yang dipersonalisasi satu per satu.',
          icon: 'fa-solid fa-share-nodes',
          badge: 'Otomasi Sebar'
        }
      ],
      userRoles: [
        {
          role: 'Tamu Undangan (Guest)',
          badge: 'Tamu Kehormatan',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          tasks: [
            'Membuka segel lilin kerajaan dan menikmati musik piringan hitam.',
            'Mengeksplorasi kartu akordeon 3D dan menyimak jadwal akad/resepsi WITA.',
            'Mengirimkan konfirmasi kehadiran (RSVP) serta amplop digital via QRIS.'
          ]
        },
        {
          role: 'Calon Mempelai (Admin)',
          badge: 'Penyelenggara',
          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
          tasks: [
            'Membuat ratusan tautan nama tamu khusus via generator link massal.',
            'Menyebarkan pesan WhatsApp undangan formal sekali klik.',
            'Memantau rekapitulasi jumlah porsi katering berdasarkan konfirmasi RSVP.'
          ]
        },
        {
          role: 'Keluarga & Panitia Acara',
          badge: 'Panitia Acara',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Membaca ucapan doa restu yang masuk real-time di buku tamu Supabase.',
            'Memastikan rute Google Maps lokasi resepsi di Sumbawa dapat diakses lancar.',
            'Mengunduh jadwal acara ke kalender smartphone (.ics file).'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Alur Interaksi Pembukaan Segel & Simulasi 3D Akordeon',
      primaryBadge: 'Luxury 3D Interaction',
      primaryIcon: 'fa-solid fa-stamp',
      primaryColor: 'bg-amber-600',
      primaryStepColor: 'text-amber-700 bg-amber-50',
      primarySteps: [
        {
          step: '01',
          name: 'Cover 100dvh Personal',
          desc: 'Tamu disambut nama pribadi dinamis dari parameter URL (?to=Nama+Tamu) dan taburan partikel debu emas.'
        },
        {
          step: '02',
          name: 'Klik Segel Lilin (Wax Seal)',
          desc: 'Efek animasi retak lilin kerajaan membuka gerbang undangan dan memicu pemutar musik otomatis.'
        },
        {
          step: '03',
          name: 'Visualizer Piringan Hitam',
          desc: 'Lagu instrumental berputar halus dengan piringan hitam berputar (jeda otomatis saat ganti tab browser).'
        },
        {
          step: '04',
          name: 'Simulasi 3D Akordeon',
          desc: 'Tamu dapat menggeser sudut pandang kartu lipat 3D dengan 3 preset: Berdiri, Rapat, dan Datar.'
        },
        {
          step: '05',
          name: 'Jadwal Acara & Google Maps',
          desc: 'Informasi akad & resepsi waktu WITA dengan tombol unduh kalender .ics dan navigasi peta.'
        }
      ],
      secondaryTitle: 'Alur Form RSVP Real-Time & Amplop Digital Metalik',
      secondaryBadge: 'RSVP & Digital Envelope',
      secondaryIcon: 'fa-solid fa-envelope-open-text',
      secondaryColor: 'bg-rose-700',
      secondaryStepColor: 'text-rose-700 bg-rose-50',
      secondarySteps: [
        {
          step: '01',
          name: 'Kartu ATM Metalik Timbul',
          desc: 'Tampilan kartu bank mewah bertekstur chip emas dengan tombol salin nomor rekening satu sentuhan.'
        },
        {
          step: '02',
          name: 'Modal QRIS Terpadu',
          desc: 'Pop-up kode QRIS nasional untuk kemudahan transfer dari seluruh bank dan e-wallet.'
        },
        {
          step: '03',
          name: 'Input Ucapan & Kehadiran',
          desc: 'Tamu menuliskan doa restu serta memilih status kehadiran (Hadir / Berhalangan).'
        },
        {
          step: '04',
          name: 'Live Feed & Confetti',
          desc: 'Ucapan tersimpan di Supabase secara real-time disertai ledakan partikel kembang api/confetti.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Mobile-First Presentation (React 18 & Vite)',
          desc: 'Desain mewah palet Burgundy (#4A0E17), Royal Gold, dan aksen belah ketupat adat Bugis-Sumbawa.'
        },
        {
          layer: 'Layer 2: 3D Transform & Motion (Framer Motion & CSS 3D)',
          desc: 'Perspektif kartu akordeon interaktif dengan akselerasi hardware GPU 60fps yang sangat halus.'
        },
        {
          layer: 'Layer 3: Audio Management (Web Audio API & Page Visibility API)',
          desc: 'Musik latar pintar yang otomatis pause saat tab diminimalkan atau membuka aplikasi lain.'
        },
        {
          layer: 'Layer 4: Real-Time Data (Supabase Client)',
          desc: 'Database Postgres serverless menyimpan pesan buku tamu dengan pub/sub real-time feed.'
        },
        {
          layer: 'Layer 5: Guest Link Generator & Automation (Google Apps Script)',
          desc: 'Generator tautan massal nama tamu dengan tombol tembak pesan WhatsApp otomatis.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Sampul Mewah 100dvh & Wax Seal Kerajaan',
        badge: 'Royal Cover',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-gem',
        items: [
          'Personalisasi Nama Tamu Dinamis: URL parameter (?to=Bapak+Ahmad) langsung tertera di amplop utama.',
          'Animasi Pecah Lilin Kerajaan: Interaksi sentuh membuka amplop segel lilin 3D dengan efek haptic visual.',
          'Hitung Mundur Menuju Hari H: Dual countdown timer akad dan resepsi berbasis zona waktu WITA.',
          'Floating Gold Particles: Hujan partikel debu emas mengapung yang memberi kesan eksklusif.'
        ]
      },
      {
        module: 'Simulasi 3D Akordeon 4 Panel Interaktif',
        badge: '3D Perspective',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-cubes',
        items: [
          '3 Sudut Pandang Presisi: Pilihan tampilan Berdiri (Standing), Rapat (Folded), dan Datar (Flat View).',
          'Akselerasi GPU 60fps: Efek bayangan dinamis dan tekukan lipatan kertas yang mengikuti sapuan jari.',
          'Ornamen Belah Ketupat Adat: Motif geometris khas Bugis-Sumbawa yang elegan dan berakar tradisi.',
          'Responsive di Seluruh Layar: Proporsi lipatan yang tetap proporsional di tablet maupun smartphone.'
        ]
      },
      {
        module: 'Piringan Hitam Audio & Rangkaian Acara',
        badge: 'Sound & Events',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
        icon: 'fa-solid fa-compact-disc',
        items: [
          'Visualizer Piringan Hitam Berputar: Jarum gramofon turun otomatis saat segel dibuka memutar musik.',
          'Smart Tab Visibility Detection: Musik otomatis berhenti jika tamu membuka tab lain dan lanjut kembali.',
          'Integrasi Google Maps & Rute: Navigasi akurat menuju Gedung Resepsi di Sumbawa Besar.',
          'Unduh Jadwal Kalender (.ics): Tamu dapat menyimpan pengingat akad & resepsi langsung ke Google Calendar/iOS.'
        ]
      },
      {
        module: 'Amplop Digital Metalik, QRIS & Form RSVP',
        badge: 'Digital Envelope',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-envelope-circle-check',
        items: [
          'Desain Kartu ATM Mewah: Tekstur chip kartu emas timbul dengan tombol salin nomor rekening instan.',
          'Modal QRIS Terpadu: Kode QRIS nasional beresolusi tinggi yang dapat di-scan dari seluruh mobile banking.',
          'Live Guestbook Feed (Supabase): Pesan ucapan selamat dari tamu langsung muncul tanpa reload halaman.',
          'Generator Link Tamu Massal: Panel admin pembuat ratusan link undangan dengan template WhatsApp rapi.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Frontend & UI Framework',
        icon: 'fa-solid fa-laptop-code',
        color: 'text-amber-600',
        items: [
          { name: 'React 18', role: 'State management modular untuk interaksi segel, akordeon, dan audio controller.' },
          { name: 'Vite 5', role: 'Bundler super cepat untuk optimasi loading gambar dan aset font kerajaan.' },
          { name: 'Tailwind CSS', role: 'Custom palet warna Burgundy (#4A0E17), Royal Gold, dan tipografi serif klasik.' }
        ]
      },
      {
        category: '3D Interaction & Animation',
        icon: 'fa-solid fa-cube',
        color: 'text-purple-600',
        items: [
          { name: 'Framer Motion', role: 'Orkestrasi animasi transisi pembukaan amplop dan gesture swipe akordeon.' },
          { name: 'CSS 3D Perspective Transforms', role: 'Manipulasi rotasi sumbu X, Y, Z untuk simulasi lipatan kartu fisik.' },
          { name: 'Canvas Confetti', role: 'Animasi ledakan partikel kembang api saat tamu berhasil mengirim ucapan RSVP.' }
        ]
      },
      {
        category: 'Audio Architecture',
        icon: 'fa-solid fa-volume-high',
        color: 'text-rose-600',
        items: [
          { name: 'HTML5 Audio & Web Audio API', role: 'Playback musik latar bebas glitch dengan transisi fade-in volume.' },
          { name: 'Page Visibility API', role: 'Deteksi status layar aktif untuk pause otomatis saat ganti tab.' }
        ]
      },
      {
        category: 'Real-Time Database & Backend',
        icon: 'fa-solid fa-database',
        color: 'text-emerald-600',
        items: [
          { name: 'Supabase (PostgreSQL)', role: 'Penyimpanan pesan buku tamu dan konfirmasi kehadiran dengan RLS aman.' },
          { name: 'Supabase Realtime Pub/Sub', role: 'Siaran instan pesan ucapan baru ke seluruh tamu yang sedang membuka web.' }
        ]
      },
      {
        category: 'Automation & Deployment',
        icon: 'fa-solid fa-cloud',
        color: 'text-blue-600',
        items: [
          { name: 'Google Apps Script', role: 'Ekstensi generator link tamu massal dan sinkronisasi ke Google Sheets.' },
          { name: 'Vercel Edge Network', role: 'Distribusi CDN global menjamin akses instan di smartphone tamu undangan.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Relasional Supabase PostgreSQL & Realtime Feed',
      badge: 'Supabase Realtime Cloud',
      description: 'Tabel database cloud terkelola dengan Row Level Security (RLS) dan listener langganan WebSocket realtime:',
      tables: [
        { name: '1. guests (6 Kolom)', fields: 'id (uuid), slug, guest_name, category (Keluarga/Sahabat/VIP), phone, is_opened' },
        { name: '2. rsvp_submissions (6 Kolom)', fields: 'id, guest_id, guest_name, attendance_status (Hadir/Tidak), total_attendees, submitted_at' },
        { name: '3. guestbook_wishes (5 Kolom)', fields: 'id, guest_name, relationship, wish_message, created_at' },
        { name: '4. bank_envelopes (5 Kolom)', fields: 'bank_id, bank_name, account_number, account_holder, qris_image_url' }
      ]
    }
  },
  {
    id: 'nakama-family-album',
    filterCategories: ['fullstack', 'creative'],
    verifiedBadge: 'Accessibility First',
    verifiedIcon: 'fa-solid fa-universal-access text-blue-700',
    prdTabLabel: 'PRD & Desain Inklusif',
    title: 'Album Kenangan Nakama — Lemari Foto Privat Keluarga',
    subtitle: 'Private Cloud Photo Vault, Interactive Family Tree & One Piece UX',
    category: 'Full Stack & Cloud Vault',
    badge: 'Family Cloud PWA',
    badgeColor: 'bg-blue-600 text-white',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 left-8 w-28 h-5 rotate-1',
    previewImage: '/assets/projects/nakama-gallery-web.webp',
    screenshots: [
      { id: 'nak-1', label: 'Beranda Galeri Lemari Foto', url: '/assets/projects/nakama-gallery-web.webp', desc: 'Lemari foto keluarga bertema petualangan One Piece dengan frame Polaroid dan filter cerdas', type: 'desktop' },
      { id: 'nak-2', label: 'Gerbang Masuk PIN Privat', url: '/assets/projects/nakama-login-web.webp', desc: 'Layar masuk 3D Gateway dengan virtual keypad layar sentuh ramah lansia tanpa keyboard fisik', type: 'desktop' },
      { id: 'nak-3', label: 'Peta Album Kertas', url: '/assets/projects/nakama-map-web.webp', desc: 'Koleksi album foto fisik dengan efek tumpukan berbayang realistis (photo stack)', type: 'desktop' },
      { id: 'nak-4', label: 'Silsilah Kru Keluarga', url: '/assets/projects/nakama-genealogy-web.webp', desc: 'Pohon silsilah visual hirarkis generasi kakek-nenek, orang tua, hingga anak dan cucu', type: 'desktop' },
      { id: 'nak-5', label: 'Panel Kapten Admin', url: '/assets/projects/nakama-admin-web.webp', desc: 'Pusat pengaturan lemari foto, manajemen hak akses keluarga, backup, dan tong sampah 30 hari', type: 'desktop' },
      { id: 'nak-6', label: 'Beranda Galeri Mobile', url: '/assets/projects/nakama-gallery-mobile.webp', desc: 'Navigasi jempol bawah (bottom navigation) yang mudah digunakan anggota keluarga di HP', type: 'mobile' },
      { id: 'nak-7', label: 'Silsilah Keluarga Mobile', url: '/assets/projects/nakama-genealogy-mobile.webp', desc: 'Struktur pohon silsilah keluarga yang tetap nyaman dieksplorasi di layar ponsel', type: 'mobile' },
      { id: 'nak-8', label: 'Keypad PIN Mobile', url: '/assets/projects/nakama-login-mobile.webp', desc: 'Tampilan layar sentuh virtual keypad PIN berukuran besar di smartphone untuk akses cepat orang tua', type: 'mobile' }
    ],
    tech: ['Node.js', 'Express', 'Supabase Storage', 'Sharp', 'Multer', 'EXIF Metadata', 'Tailwind CSS'],
    description: 'Aplikasi web privat penyimpanan arsip foto dan kenangan keluarga bertema One Piece. Dirancang khusus dengan prinsip accessibility-first agar mudah dioperasikan oleh orang tua/lansia melalui tombol angka PIN layar sentuh besar, silsilah pohon keluarga interaktif, pembagian album bergaya lemari arsip fisik, ekstraksi metadata foto otomatis, serta tombol sekali klik untuk berbagi ke grup WhatsApp keluarga.',
    highlights: [
      'Virtual Keypad PIN layar sentuh besar yang ramah lansia/orang tua tanpa keyboard fisik',
      'Silsilah Kru: Pohon silsilah visual hirarkis multi-generasi keluarga yang interaktif',
      'Ekstraksi metadata foto otomatis (tanggal, lokasi, model kamera) menggunakan Sharp & EXIF',
      'Keamanan privat berbasis Supabase Storage dengan auto-backup berkala & recovery trash 30 hari'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/album-kenangan-nakama',
    prd: {
      philosophy: 'Momen berharga keluarga kerap kali berserakan di grup chat WhatsApp dan terhapus seiring berjalannya waktu saat ganti perangkat. Album Kenangan Nakama dirancang sebagai "Brankas Kenangan Abadi" bertema bajak laut One Piece: memadukan keamanan cloud privat dengan prinsip aksesibilitas tinggi untuk lansia/orang tua (tombol PIN virtual besar tanpa keyboard), silsilah pohon keluarga multi-generasi, serta ekstraksi otomatis tanggal dan lokasi foto.',
      targetSLA: 'Pemuatan galeri foto instan dengan kompresi thumbnail WebP di bawah 200 milidetik.',
      problemStatements: [
        {
          title: 'Hilangnya Foto Keluarga di Riwayat Chat',
          desc: 'Foto di WhatsApp sering terhapus setelah ganti HP atau terkompresi hingga buram dan pecah saat dicetak.',
          icon: 'fa-solid fa-images',
          badge: 'Preservasi Kenangan'
        },
        {
          title: 'Kerumitan Login bagi Orang Tua/Lansia',
          desc: 'Orang tua sering lupa password teks rumit dan kesulitan mengetik di keyboard virtual kecil smartphone.',
          icon: 'fa-solid fa-wheelchair',
          badge: 'Ramah Lansia'
        },
        {
          title: 'Kurangnya Pemahaman Silsilah Keluarga',
          desc: 'Anak cucu sering tidak mengenal nama lengkap dan hubungan kekerabatan kakek, nenek, paman, dan bibi.',
          icon: 'fa-solid fa-sitemap',
          badge: 'Silsilah Trah'
        }
      ],
      userRoles: [
        {
          role: 'Anggota Senior (Orang Tua / Kakek Nenek)',
          badge: 'Senior Nakama',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          tasks: [
            'Membuka album dengan PIN angka besar layar sentuh tanpa mengetik.',
            'Menikmati album foto masa lalu berbingkai Polaroid klasik.',
            'Menelusuri foto cucu dan silsilah keluarga secara mudah.'
          ]
        },
        {
          role: 'Kolektor Foto (Anak / Remaja)',
          badge: 'Perekam Momen',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
          tasks: [
            'Mengunggah foto momen wisuda, liburan, dan mudik dari ponsel.',
            'Menambahkan catatan cerita kenangan dan caption hangat.',
            'Membagikan tautan album ke grup WhatsApp keluarga sekali sentuh.'
          ]
        },
        {
          role: 'Kapten Keluarga (Family Admin)',
          badge: 'Kapten Brankas',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Mengelola master silsilah kru keluarga dan hubungan kekerabatan.',
            'Mengatur hak akses PIN keluarga dan pencadangan (auto-backup) cloud.',
            'Memulihkan foto yang tidak sengaja terhapus via Recycle Bin 30 hari.'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Alur Akses PIN Ramah Lansia & Navigasi Lemari Foto',
      primaryBadge: 'Accessibility First',
      primaryIcon: 'fa-solid fa-key',
      primaryColor: 'bg-blue-600',
      primaryStepColor: 'text-blue-700 bg-blue-100',
      primarySteps: [
        {
          step: '01',
          name: 'Gerbang Masuk 3D Gateway',
          desc: 'Layar sambutan privat dengan papan kayu bertema kapal Nakama dan logo Jolly Roger keluarga.'
        },
        {
          step: '02',
          name: 'Virtual Keypad PIN Besar',
          desc: 'Tombol angka sentuh 0-9 ukuran besar ramah sentuhan lansia tanpa perlu membuka keyboard fisik HP.'
        },
        {
          step: '03',
          name: 'Verifikasi Sesi Terenkripsi',
          desc: 'Pencocokan PIN keluarga via bcrypt hash dan penerbitan sesi aman di cookie browser.'
        },
        {
          step: '04',
          name: 'Navigasi Lemari Foto',
          desc: 'Foto dikelompokkan ke dalam rak album fisik (Pernikahan, Mudik, Wisuda, Reuni Akbar).'
        },
        {
          step: '05',
          name: 'Tampilan Polaroid Klasik',
          desc: 'Foto disajikan dengan frame polaroid klasik lengkap dengan catatan tangan dan tanggal kenangan.'
        }
      ],
      secondaryTitle: 'Alur Ekstraksi Metadata EXIF & Kompresi Cloud Vault',
      secondaryBadge: 'EXIF & Cloud Pipeline',
      secondaryIcon: 'fa-solid fa-camera-rotate',
      secondaryColor: 'bg-indigo-600',
      secondaryStepColor: 'text-indigo-700 bg-indigo-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Multi-File Upload (Multer)',
          desc: 'Pengguna memilih beberapa foto sekaligus dari galeri kamera ponsel secara bersamaan.'
        },
        {
          step: '02',
          name: 'Ekstraksi Metadata EXIF',
          desc: 'Sistem membaca tanggal asli pengambilan foto, merek kamera, dan koordinat lokasi otomatis.'
        },
        {
          step: '03',
          name: 'Optimasi WebP (Sharp Engine)',
          desc: 'Gambar dikompresi menjadi thumbnail ringan WebP untuk akses cepat tanpa merusak file asli.'
        },
        {
          step: '04',
          name: 'Sinkronisasi Supabase Vault',
          desc: 'File terdistribusi aman ke bucket cloud dengan proteksi token dan pemulihan tong sampah 30 hari.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: Mobile PWA Client (HTML5, Tailwind & Vanilla JS)',
          desc: 'Desain responsif bertema bajak laut dengan bottom-bar navigation ramah jempol smartphone.'
        },
        {
          layer: 'Layer 2: API Gateway & Session Guard (Express.js)',
          desc: 'Pengamanan akses rute dengan verifikasi cookie PIN sesi terenkripsi bcrypt.'
        },
        {
          layer: 'Layer 3: Image Processing Pipeline (Sharp & EXIF-Parser)',
          desc: 'Generator thumbnail WebP otomatis dan ekstraktor informasi tanggal & kamera foto.'
        },
        {
          layer: 'Layer 4: Cloud Storage Gateway (Supabase Storage)',
          desc: 'Penyimpanan arsip foto keluarga dengan enkripsi at-rest dan CDN global berkecepatan tinggi.'
        },
        {
          layer: 'Layer 5: Genealogy Visualizer (SVG Hierarchical Tree)',
          desc: 'Komponen pohon silsilah visual menghubungkan 3 generasi keluarga secara interaktif.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Beranda Galeri Lemari Foto',
        badge: 'Photo Vault',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-folder-open',
        items: [
          'Tampilan Rak Lemari Kayu: Visualisasi lemari foto bertema One Piece dengan rak album tematik.',
          'Bingkai Polaroid Klasik: Foto dibalut bingkai polaroid putih dengan teks tulisan tangan kenangan.',
          'Penyaring Tahun & Kategori: Filter cepat berdasarkan tahun kejadian dan kategori momen keluarga.',
          'Tampilan Layar Penuh (Lightbox): Mode inspeksi foto resolusi tinggi dengan gestur pinch-to-zoom.'
        ]
      },
      {
        module: 'Gerbang Masuk PIN Ramah Lansia',
        badge: 'Accessibility',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-lock',
        items: [
          'Virtual Keypad Layar Sentuh Besar: Tombol angka sentuh bundar besar anti-salah pencet untuk lansia.',
          'Tanpa Repot Password Teks: Cukup 4-6 digit PIN keluarga yang mudah dihafal seluruh anggota trah.',
          'Sesi Login Tahan Lama: Anggota keluarga tidak perlu login berulang-ulang setiap membuka aplikasi.',
          'Enkripsi Bcrypt Aman: Hash PIN keluarga terlindungi dari kebocoran data di sisi server.'
        ]
      },
      {
        module: 'Silsilah Kru Keluarga (Genealogy Tree)',
        badge: 'Family Tree',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-sitemap',
        items: [
          'Peta Hirarkis 3 Generasi: Hubungan visual dari kakek-nenek, orang tua, paman/bibi, hingga anak & cucu.',
          'Avatar Profil Kru: Foto profil bulat anggota keluarga dengan nama panggilan dan tanggal lahir.',
          'Filter Foto Berdasarkan Orang: Klik profil anggota keluarga untuk melihat seluruh foto kenangan bersamanya.',
          'Navigasi Responsif di HP: Struktur pohon silsilah yang dapat digeser (pan/drag) dengan lancar.'
        ]
      },
      {
        module: 'Panel Kapten Admin & Tong Sampah 30 Hari',
        badge: 'Admin & Safety',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-trash-can-arrow-up',
        items: [
          'Recycle Bin Recovery 30 Hari: Foto yang tidak sengaja terhapus tersimpan aman dan dapat dipulihkan kapan saja.',
          'Ekstraksi Metadata EXIF Otomatis: Membaca tanggal pemotretan, merek kamera, dan lokasi dari berkas asli.',
          'Auto-Compression Sharp WebP: Menghemat kapasitas penyimpanan hingga 75% tanpa mengurangi ketajaman visual.',
          'Unduh Arsip Keluarga Sekaligus: Opsi download seluruh foto dalam satu album ke format ZIP.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Backend & Server Runtime',
        icon: 'fa-solid fa-server',
        color: 'text-blue-600',
        items: [
          { name: 'Node.js LTS', role: 'Runtime backend server untuk menangani upload file dan endpoint API RESTful.' },
          { name: 'Express.js', role: 'Web framework untuk routing proteksi sesi PIN dan manajemen aset statis.' },
          { name: 'Multer', role: 'Middleware multipart form-data untuk penanganan upload foto massal.' }
        ]
      },
      {
        category: 'Image Processing & EXIF',
        icon: 'fa-solid fa-camera',
        color: 'text-indigo-600',
        items: [
          { name: 'Sharp Engine', role: 'Kompresi gambar berkecepatan tinggi ke format WebP hemat bandwidth.' },
          { name: 'Exif-Parser', role: 'Membaca metadata tanggal asli pemotretan dan informasi kamera dari file JPEG.' }
        ]
      },
      {
        category: 'Cloud Storage & CDN',
        icon: 'fa-solid fa-cloud',
        color: 'text-purple-600',
        items: [
          { name: 'Supabase Storage', role: 'Penyimpanan cloud bucket S3-compatible dengan proteksi token privat.' },
          { name: 'Global CDN Delivery', role: 'Pemuatan galeri foto instan di mana pun anggota keluarga berada.' }
        ]
      },
      {
        category: 'Frontend & Accessibility',
        icon: 'fa-solid fa-universal-access',
        color: 'text-emerald-600',
        items: [
          { name: 'Tailwind CSS', role: 'Desain responsif bertema kayu kapal One Piece dengan kontras tinggi.' },
          { name: 'Virtual Touch Keypad', role: 'Antarmuka angka sentuh besar yang mudah dipencet tanpa keyboard HP.' },
          { name: 'SVG Genealogy Tree', role: 'Komponen visual interaktif pohon silsilah keluarga multi-generasi.' }
        ]
      },
      {
        category: 'Security & Data Retention',
        icon: 'fa-solid fa-shield-halved',
        color: 'text-rose-600',
        items: [
          { name: 'Bcryptjs', role: 'Hashing PIN sesi keluarga satu arah untuk mencegah akses orang tak berwenang.' },
          { name: '30-Day Trash Retention', role: 'Mekanisme soft-delete untuk mencegah kehilangan foto kenangan secara permanen.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Data Album Kenangan & Supabase Storage',
      badge: 'Encrypted Cloud Storage',
      description: 'Arsitektur penyimpanan berkas foto keluarga dengan ekstraksi metadata EXIF dan otentikasi PIN privat:',
      tables: [
        { name: '1. albums (6 Kolom)', fields: 'album_id, title, theme (One Piece Theme), cover_photo_url, photo_count, created_at' },
        { name: '2. photos (8 Kolom)', fields: 'photo_id, album_id, file_path_webp, caption, taken_date, location_name, camera_model, file_size' },
        { name: '3. genealogy_members (7 Kolom)', fields: 'member_id, full_name, call_name, generation_level (1/2/3), parent_id, spouse_id, avatar_url' },
        { name: '4. family_sessions (5 Kolom)', fields: 'session_id, pin_hash (bcrypt), access_role, last_login_ip, expires_at' }
      ]
    }
  },
  {
    id: 'sasak-classifier',
    filterCategories: ['ai'],
    verifiedBadge: 'SINTA 4 Peer-Reviewed',
    verifiedIcon: 'fa-solid fa-award text-purple-700',
    prdTabLabel: 'PRD & Metodologi Riset',
    title: 'Sasak Script Classification Web App',
    subtitle: 'Deep Learning Convolutional Neural Network (CNN) VGG16/VGG19 — SINTA 4 Accredited Journal',
    category: 'AI & Computer Vision',
    badge: 'SINTA 4 Research',
    badgeColor: 'bg-purple-700 text-white',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-6 w-24 h-5 -rotate-2',
    previewImage: '/assets/projects/sasak-cnn-preview.svg',
    screenshots: [
      { id: 'sasak-1', label: 'Arsitektur CNN & Inferensi Citra', url: '/assets/projects/sasak-cnn-preview.svg', desc: 'Diagram arsitektur Deep Learning CNN VGG16 & VGG19 dengan akurasi 94.6% untuk klasifikasi aksara Sasak SINTA 4', type: 'desktop' }
    ],
    gradient: 'from-purple-900 via-indigo-900 to-purple-800',
    iconText: 'ᬅ ᬓ ᬱ ᬭ',
    iconSubtext: 'Accuracy 94.6% • VGG16/VGG19',
    tech: ['Python 3.10', 'TensorFlow / Keras', 'CNN (VGG16 & VGG19)', 'OpenCV', 'Streamlit', 'Scikit-Learn'],
    description: 'Platform web interaktif pengenalan dan klasifikasi citra tulisan tangan aksara tradisional Sasak pada daun lontar berbasis Deep Learning Convolutional Neural Network (CNN). Menggunakan arsitektur transfer learning VGG16 & VGG19 dengan tingkat akurasi 94.6%, dan telah diterbitkan pada Jurnal Ilmiah Terakreditasi Nasional SINTA 4.',
    highlights: [
      'Model Deep Learning CNN VGG16 & VGG19 dengan tingkat akurasi 94.6%',
      'Segmentasi otomatis karakter aksara kuno Sasak pada daun lontar (Otsu Thresholding)',
      'Interface interaktif berbasis Streamlit untuk inferensi citra real-time <120ms',
      'Publikasi Ilmiah Resmi pada Jurnal Terakreditasi Nasional SINTA 4'
    ],
    repoUrl: 'https://github.com/ElgaAlfarza/sasak-script-cnn-classifier',
    prd: {
      philosophy: 'Naskah kuno aksara Sasak (Lontar Monyeh & Babad Lombok) merupakan warisan budaya Nusantara yang terancam punah. Sistem ini dibangun untuk mendigitalkan dan mengklasifikasikan karakter tulisan tangan aksara Sasak secara otomatis menggunakan Deep Learning Convolutional Neural Network (arsitektur VGG16 dan VGG19), mencapai akurasi 94.6% dan telah dipublikasikan pada Jurnal Ilmiah Nasional Terakreditasi SINTA 4.',
      targetSLA: 'Waktu inferensi klasifikasi citra di bawah 120 milidetik per karakter dengan akurasi 94.6%.',
      problemStatements: [
        {
          title: 'Pudarnya Kemampuan Membaca Aksara Kuno',
          desc: 'Generasi muda kesulitan mengenali dan membaca ragam bentuk goresan aksara tradisional Sasak pada daun lontar kuno.',
          icon: 'fa-solid fa-book-skull',
          badge: 'Pelestarian Budaya'
        },
        {
          title: 'Kerusakan Fisik Naskah Kuno Lontar',
          desc: 'Daun lontar rentan lapuk, berjamur, dan pudar dimakan usia, menuntut upaya penyelamatan dan digitalisasi secara cepat.',
          icon: 'fa-solid fa-scroll',
          badge: 'Preservasi Digital'
        },
        {
          title: 'Tingginya Variasi Goresan Tangan',
          desc: 'Karakter tulisan tangan memiliki ketebalan goresan dan lengkungan unik yang sulit dideteksi metode computer vision konvensional.',
          icon: 'fa-solid fa-signature',
          badge: 'Computer Vision AI'
        }
      ],
      userRoles: [
        {
          role: 'Peneliti Filologi & Budayawan',
          badge: 'Peneliti Naskah',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
          tasks: [
            'Menganalisis naskah kuno lontar dan memvalidasi teks babad sejarah Sasak.',
            'Mengidentifikasi karakter aksara kuno yang telah pudar atau terpotong.',
            'Memanfaatkan hasil klasifikasi AI untuk transliterasi naskah ke huruf latin.'
          ]
        },
        {
          role: 'Mahasiswa & Akademisi AI',
          badge: 'Akademisi AI',
          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
          tasks: [
            'Menguji model klasifikasi CNN dan membandingkan performa VGG16 vs VGG19.',
            'Menganalisis matriks evaluasi (Confusion Matrix, Precision, Recall, F1-Score).',
            'Mengembangkan riset lanjutan untuk aksara daerah Nusantara lainnya.'
          ]
        },
        {
          role: 'Masyarakat Umum & Penggiat Budaya',
          badge: 'Edukasi Budaya',
          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          tasks: [
            'Mempelajari bentuk 18 karakter utama aksara Sasak secara interaktif.',
            'Mengunggah foto tulisan aksara Sasak di web Streamlit untuk cek akurasi.',
            'Melihat nama aksara dan bunyi fonetik pelafalannya secara langsung.'
          ]
        }
      ]
    },
    workflow: {
      primaryTitle: 'Pipeline Preprocessing Citra & Segmentasi Karakter',
      primaryBadge: 'Computer Vision Preprocessing',
      primaryIcon: 'fa-solid fa-microscope',
      primaryColor: 'bg-purple-700',
      primaryStepColor: 'text-purple-700 bg-purple-100',
      primarySteps: [
        {
          step: '01',
          name: 'Akuisisi Citra Naskah',
          desc: 'Input foto naskah aksara Sasak melalui kamera ponsel atau pemindai beresolusi tinggi.'
        },
        {
          step: '02',
          name: 'Grayscale & Noise Reduction',
          desc: 'Konversi citra ke ruang warna kelabu (grayscale) dan reduksi noise serat daun lontar dengan Gaussian Blur.'
        },
        {
          step: '03',
          name: 'Adaptive Thresholding (Otsu)',
          desc: 'Binerisasi adaptif memisahkan goresan aksara hitam dari latar serat daun lontar yang kotor.'
        },
        {
          step: '04',
          name: 'Bounding Box Segmentation',
          desc: 'Deteksi kontur (contour extraction) untuk memisahkan setiap karakter aksara menjadi citra mandiri.'
        },
        {
          step: '05',
          name: 'Normalisasi Matriks 224x224',
          desc: 'Penskalaan ukuran citra ke dimensi input standar model CNN (224x224 piksel) dan normalisasi piksel [0, 1].'
        }
      ],
      secondaryTitle: 'Pipeline Ekstraksi Fitur & Inferensi Deep Learning CNN',
      secondaryBadge: 'VGG16 / VGG19 Deep CNN',
      secondaryIcon: 'fa-solid fa-brain',
      secondaryColor: 'bg-indigo-600',
      secondaryStepColor: 'text-indigo-700 bg-indigo-100',
      secondarySteps: [
        {
          step: '01',
          name: 'Ekstraksi Fitur Konvolusi',
          desc: 'Melewati blok konvolusi 2D dan MaxPooling untuk mengekstrak pola lengkungan goresan aksara.'
        },
        {
          step: '02',
          name: 'Dense & Dropout 0.5',
          desc: 'Lapisan Fully Connected dense 1024 unit dengan aktivasi ReLU dan Dropout 0.5 untuk mencegah overfitting.'
        },
        {
          step: '03',
          name: 'Klasifikasi Softmax 18 Kelas',
          desc: 'Menghitung distribusi probabilitas kelas aksara Sasak (Ha, Na, Ca, Ra, Ka, Da, Ta, Sa, Wa, La, Pa...).'
        },
        {
          step: '04',
          name: 'Output Confidence Score',
          desc: 'Menampilkan nama aksara terpilih, nilai keyakinan (confidence score), dan inferensi berkecepatan <120ms.'
        }
      ],
      backendArchitecture: [
        {
          layer: 'Layer 1: User Interface (Streamlit & Python Web)',
          desc: 'Antarmuka interaktif unggah citra, penyesuaian threshold, dan visualisasi hasil klasifikasi.'
        },
        {
          layer: 'Layer 2: Image Processing Engine (OpenCV & PIL)',
          desc: 'Pustaka computer vision untuk manipulasi matriks gambar, thresholding, dan crop kontur.'
        },
        {
          layer: 'Layer 3: Deep Learning Framework (TensorFlow & Keras)',
          desc: 'Runtime eksekusi model CNN dengan bobot terlatih (pre-trained fine-tuned weights).'
        },
        {
          layer: 'Layer 4: Evaluation & Analytics (Scikit-Learn & Matplotlib)',
          desc: 'Kalkulasi confusion matrix, precision, recall, F1-score, dan grafik kurva akurasi.'
        },
        {
          layer: 'Layer 5: Academic Publication Gateway (SINTA 4)',
          desc: 'Integrasi metodologi riset ilmiah yang telah lolos peer-review jurnal nasional bereputasi.'
        }
      ]
    },
    fullFeatures: [
      {
        module: 'Model Deep Learning CNN (VGG16 & VGG19)',
        badge: 'Deep CNN Core',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        icon: 'fa-solid fa-network-wired',
        items: [
          'Arsitektur Konvolusi Multi-Lapis: VGG16 (13 conv layers) dan VGG19 (16 conv layers) untuk ekstraksi fitur mendalam.',
          'Klasifikasi 18 Karakter Utama: Mengenali seluruh aksara dasar Sasak (Ha, Na, Ca, Ra, Ka, Da, Ta, Sa...).',
          'Fine-Tuning Transfer Learning: Bobot ImageNet yang di-fine tune secara khusus pada dataset naskah lokal.',
          'Dropout Regularization: Teknik pencegahan overfitting agar model mampu menggeneralisasi goresan tangan baru.'
        ]
      },
      {
        module: 'Tingkat Akurasi Tinggi 94.6% & Evaluasi',
        badge: 'Evaluation Matrix',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: 'fa-solid fa-chart-pie',
        items: [
          'Akurasi Uji 94.6%: Teruji pada ratusan sampel citra lontar tulisan tangan asli dengan cross-validation.',
          'Confusion Matrix Lengkap: Analisis akurat tingkat presisi dan recall per kelas karakter aksara.',
          'Waktu Inferensi Kilat: Eksekusi prediksi citra di bawah 120 milidetik per karakter aksara.',
          'Kurva Loss & Accuracy: Grafik visualisasi proses training yang stabil tanpa indikasi overfitting.'
        ]
      },
      {
        module: 'Segmentasi Citra Naskah Lontar Otomatis',
        badge: 'Computer Vision',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        icon: 'fa-solid fa-crop-simple',
        items: [
          'Otsu Adaptive Thresholding: Pemisahan goresan tinta dari latar serat daun lontar yang kotor dan berjamur.',
          'Contour Bounding Box: Pemotongan karakter mandiri secara otomatis dari sebaris kalimat naskah lontar panjang.',
          'Denoising Filter: Pembersihan bintik-bintik debu naskah kuno menggunakan Gaussian dan Median Blur.',
          'Penskalaan Matriks 224x224: Normalisasi otomatis rasio aspek gambar sebelum diumpankan ke model CNN.'
        ]
      },
      {
        module: 'Web Interface Streamlit & Publikasi SINTA 4',
        badge: 'Academic Research',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: 'fa-solid fa-graduation-cap',
        items: [
          'Antarmuka Web Interaktif: Memungkinkan penguji mengunggah gambar dan melihat probabilitas klasifikasi seketika.',
          'Visualisasi Confidence Score: Menampilkan persentase keyakinan model terhadap 3 kandidat aksara teratas.',
          'Diterbitkan di Jurnal SINTA 4: Pengakuan akademik resmi atas metodologi dan kontribusi pelestarian budaya.',
          'Dokumentasi Riset Terbuka: Kode sumber repositori dan bobot model terbuka untuk kolaborasi penelitian filologi.'
        ]
      }
    ],
    techStackDetails: [
      {
        category: 'Machine Learning & AI Framework',
        icon: 'fa-solid fa-brain',
        color: 'text-purple-600',
        items: [
          { name: 'Python 3.10', role: 'Bahasa pemrograman utama untuk pemrosesan data ilmiah dan arsitektur model.' },
          { name: 'TensorFlow 2 & Keras', role: 'Framework deep learning untuk training, validasi, dan inferensi model CNN.' },
          { name: 'VGG16 & VGG19', role: 'Arsitektur neural network konvolusi dalam untuk klasifikasi visual pola goresan.' }
        ]
      },
      {
        category: 'Computer Vision & Preprocessing',
        icon: 'fa-solid fa-eye',
        color: 'text-blue-600',
        items: [
          { name: 'OpenCV (cv2)', role: 'Pustaka computer vision untuk manipulasi matriks, thresholding Otsu, dan kontur.' },
          { name: 'Pillow (PIL)', role: 'Manipulasi format gambar, rotasi naskah, dan normalisasi kanvas citra.' }
        ]
      },
      {
        category: 'Interactive Web GUI',
        icon: 'fa-solid fa-globe',
        color: 'text-emerald-600',
        items: [
          { name: 'Streamlit Framework', role: 'Pengembangan antarmuka web interaktif pythonik tanpa perlu backend terpisah.' },
          { name: 'Matplotlib & Seaborn', role: 'Visualisasi grafik confusion matrix dan kurva performa akurasi model.' }
        ]
      },
      {
        category: 'Data Science & Evaluasi Ilmiah',
        icon: 'fa-solid fa-square-root-variable',
        color: 'text-amber-600',
        items: [
          { name: 'Scikit-Learn', role: 'Metrik evaluasi klasifikasi (Precision, Recall, F1-Score, K-Fold Validation).' },
          { name: 'NumPy & Pandas', role: 'Komputasi matriks tensor dan manajemen dataset naskah lontar.' }
        ]
      },
      {
        category: 'Akreditasi & Publikasi Riset',
        icon: 'fa-solid fa-award',
        color: 'text-rose-600',
        items: [
          { name: 'Jurnal SINTA 4', role: 'Publikasi ilmiah terakreditasi Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.' },
          { name: 'Pelestarian Aksara Nusantara', role: 'Dampak nyata digitalisasi warisan budaya Sasak Lombok berbasis kecerdasan buatan.' }
        ]
      }
    ],
    databaseSchema: {
      title: 'Skema Arsitektur Deep Learning & Dataset Naskah Kuno',
      badge: 'CNN Weights & Classes',
      description: 'Spesifikasi dataset naskah daun lontar Sasak dan matriks output probabilitas inferensi model CNN:',
      tables: [
        { name: '1. lontar_dataset (6 Kolom)', fields: 'image_id, source_manuscript, character_label, resolution (224x224x3), split_type (Train/Val/Test), augmentation_type' },
        { name: '2. cnn_layers_vgg16 (5 Kolom)', fields: 'layer_name, filter_count, kernel_size (3x3), activation (ReLU), output_shape' },
        { name: '3. classes_sasak_18 (4 Kolom)', fields: 'class_index (0-17), latin_char (Ha, Na, Ca, Ra, Ka...), unicode_glyph (ᬅ, ᬓ, ᬱ...), sample_count' },
        { name: '4. evaluation_metrics (6 Kolom)', fields: 'experiment_id, architecture (VGG16 vs VGG19), accuracy (94.6%), precision, recall, f1_score' }
      ]
    }
  },
]

export const ACTIVITY_PHOTOS = [
  {
    id: 'photo-01',
    url: '/assets/gallery/activity-01-wisuda.webp',
    width: 962,
    height: 1024,
    objectPosition: '50% 50%',
    title: 'Wisuda S1 Ilmu Komputer 🎓',
    tag: 'CUM LAUDE 3.76',
    tagColor: 'bg-amber-400 text-slate-900',
    category: 'Universitas Bumigora (2024)',
    description: 'Foto studio resmi kelulusan S1 Ilmu Komputer Universitas Bumigora dengan predikat kehormatan Cum Laude (IPK 3.76 / 4.00).',
    rotation: '-rotate-2',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-10 w-24 h-5 rotate-1',
  },
  {
    id: 'photo-02',
    url: '/assets/gallery/activity-02-puncak-nanggi.jpg',
    width: 720,
    height: 1280,
    objectPosition: '50% 92%',
    title: 'Puncak Nanggi 2.050 MDPL ⛰️',
    tag: 'SEMBALUN LOMBOK',
    tagColor: 'bg-emerald-600 text-white',
    category: 'Mendaki & Menikmati Alam',
    description: 'Aktivitas mendaki dan menikmati panorama alam di Puncak Nanggi 2.050 MDPL Sembalun, Lombok Timur untuk melatih kebugaran fisik dan kecintaan pada alam.',
    rotation: 'rotate-2',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-8 w-24 h-5 -rotate-2',
  },
  {
    id: 'photo-03',
    url: '/assets/gallery/activity-03-bioskop.webp',
    width: 960,
    height: 1280,
    objectPosition: '50% 50%',
    title: 'Santai Nonton Bioskop 🎬',
    tag: 'WEEKEND VIBES',
    tagColor: 'bg-indigo-600 text-white',
    category: 'Film Agak Laen • Refreshing',
    description: 'Momen santai akhir pekan menonton film komedi di bioskop untuk menyegarkan pikiran dan beristirahat sejenak di sela rutinitas.',
    rotation: '-rotate-1',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-8 w-24 h-5 rotate-2',
  },
  {
    id: 'photo-04',
    url: '/assets/gallery/activity-04-maraton.webp',
    width: 864,
    height: 1367,
    objectPosition: '50% 28%',
    title: 'Lari Maraton & Fun Run 🏃‍♂️',
    tag: 'RUNNING 10K',
    tagColor: 'bg-amber-500 text-slate-950',
    category: 'Olahraga & Disiplin Fisik',
    description: 'Aktivitas olahraga lari jarak jauh bersama pelari jalanan untuk melatih stamina, ketahanan nafas, dan disiplin fisik sesuai prinsip ketahanan diri.',
    rotation: 'rotate-2',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-10 w-24 h-5 -rotate-1',
  },
  {
    id: 'photo-05',
    url: '/assets/gallery/activity-05-wisuda-sahabat.webp',
    width: 720,
    height: 1280,
    objectPosition: '50% 92%',
    title: 'Wisuda Bareng Sahabat 🎓',
    tag: 'S.KOM SQUAD',
    tagColor: 'bg-purple-700 text-white',
    category: 'Studio Wisuda • Univ. Bumigora',
    description: 'Momen seru dan penuh tawa foto wisuda bersama sahabat-sahabat seperjuangan S1 Ilmu Komputer Universitas Bumigora mengenakan jas dan selempang kelulusan.',
    rotation: '-rotate-2',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-12 w-24 h-5 rotate-1',
  },
  {
    id: 'photo-06',
    url: '/assets/gallery/activity-06-kacamata-hitam.webp',
    width: 720,
    height: 1280,
    objectPosition: '50% 98%',
    title: 'Photoshoot Kacamata Hitam 😎',
    tag: 'BESTIES',
    tagColor: 'bg-slate-800 text-white',
    category: 'Studio Session • Sahabat Dekat',
    description: 'Sesi foto studio tematik monokrom hitam putih memakai kacamata hitam bersama kawan-kawan akrab untuk mengabadikan kebersamaan yang hangat.',
    rotation: 'rotate-1',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-10 w-24 h-5 rotate-2',
  },
  {
    id: 'photo-07',
    url: '/assets/gallery/activity-07-almamater-biru.webp',
    width: 720,
    height: 1280,
    objectPosition: '50% 92%',
    title: 'Jas Almamater Biru 💙',
    tag: 'KAMPUS LIFE',
    tagColor: 'bg-blue-600 text-white',
    category: 'Ilmu Komputer Bumigora',
    description: 'Pose ekspresif dan ceria bersama rekan-rekan kuliah satu jurusan mengenakan jas almamater biru kebanggaan kampus Universitas Bumigora.',
    rotation: '-rotate-1',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-8 w-24 h-5 -rotate-2',
  },
  {
    id: 'photo-08',
    url: '/assets/gallery/activity-08-seperjuangan.webp',
    width: 720,
    height: 1280,
    objectPosition: '50% 85%',
    title: 'Potret Seperjuangan Kuliah 🤝',
    tag: 'ALMAMATER',
    tagColor: 'bg-indigo-700 text-white',
    category: 'Kenangan Masa Kuliah',
    description: 'Potret kenangan bersama teman-teman seperjuangan selama menempuh studi bangku perkuliahan di Universitas Bumigora.',
    rotation: 'rotate-2',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-12 w-24 h-5 -rotate-1',
  },
  {
    id: 'photo-09',
    url: '/assets/gallery/activity-09-kampus-mengajar-langit-sore.webp',
    width: 576,
    height: 428,
    frameAspect: 'aspect-[4/3]',
    objectPosition: '50% 50%',
    title: 'Langit Sore • KM 7 📚',
    tag: 'PERPUSTAKAAN MATARAM',
    tagColor: 'bg-rose-700 text-white',
    category: 'SMPN 20 Mataram • Kampus Mengajar 7',
    description: 'Sinergi tim Kampus Mengajar Angkatan 7 SMP Negeri 20 Mataram bersama Dinas Kearsipan dan Perpustakaan Kota Mataram dalam inovasi layanan literasi "Langit Sore".',
    rotation: '-rotate-1',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-10 w-24 h-5 rotate-1',
  },
  {
    id: 'photo-10',
    url: '/assets/gallery/activity-10-kampus-mengajar-tim.webp',
    width: 576,
    height: 1024,
    objectPosition: '50% 80%',
    title: 'Tim Kampus Mengajar 7 🏫',
    tag: 'SMPN 20 MATARAM',
    tagColor: 'bg-red-800 text-white',
    category: 'Pengabdian Pendidikan (2024)',
    description: 'Foto tim mahasiswa Kampus Mengajar Angkatan 7 di halaman SMP Negeri 20 Mataram selama mendampingi program literasi, numerasi, AKM Kelas, dan digitalisasi sekolah.',
    rotation: 'rotate-2',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-8 w-24 h-5 -rotate-2',
  },
  {
    id: 'photo-11',
    url: '/assets/gallery/activity-11-festival-literasi.webp',
    width: 576,
    height: 428,
    frameAspect: 'aspect-[4/3] lg:aspect-[16/10]',
    wideDesktop: true,
    objectPosition: '50% 58%',
    title: 'Festival Literasi & Hardiknas 🎓',
    tag: 'DEWAN GURU • SMPN 20',
    tagColor: 'bg-blue-700 text-white',
    category: 'SMPN 20 Mataram • Kampus Mengajar 7',
    description: 'Kebersamaan bersama jajaran dewan guru SMP Negeri 20 Mataram pada peringatan Hari Pendidikan Nasional dan Festival Literasi Sekolah.',
    rotation: '-rotate-1',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-12 w-28 h-5 rotate-1',
  },
  {
    id: 'photo-12',
    url: '/assets/gallery/activity-12-unram-run-start.webp',
    width: 1024,
    height: 682,
    frameAspect: 'aspect-[3/2]',
    objectPosition: '50% 45%',
    title: 'Lomba Maraton UNRAM Run 🏃‍♂️',
    tag: 'BIB 012 • UNRAM',
    tagColor: 'bg-amber-500 text-slate-950',
    category: 'Lomba Lari • Universitas Mataram',
    description: 'Persiapan di garis start kejuaraan lari maraton Universitas Mataram (UNRAM Run 2024) bersama para pelari dengan nomor dada 012.',
    rotation: 'rotate-1',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-10 w-24 h-5 rotate-2',
  },
  {
    id: 'photo-13',
    url: '/assets/gallery/activity-13-unram-run-2024.webp',
    width: 1024,
    height: 682,
    frameAspect: 'aspect-[3/2] lg:aspect-[16/10]',
    wideDesktop: true,
    objectPosition: '50% 42%',
    title: 'UNRAM Run 2024 Nasional 🏅',
    tag: 'UNRAM RUN 2024',
    tagColor: 'bg-indigo-700 text-white',
    category: 'Kompetisi Lari Tingkat Nasional',
    description: 'Suasana garis start lomba lari maraton tingkat nasional UNRAM Run 2024 yang diikuti ratusan peserta kompetitif dari berbagai daerah.',
    rotation: '-rotate-1',
    tape: 'washi-tape-tan',
    tapePosition: '-top-3 left-12 w-28 h-5 -rotate-1',
  },
  {
    id: 'photo-14',
    url: '/assets/gallery/activity-14-djiwadji-terkini.webp',
    width: 576,
    height: 1024,
    objectPosition: '50% 60%',
    title: 'Aktivitas Terkini — Bali ✨',
    tag: 'CURRENT • DENPASAR',
    tagColor: 'bg-emerald-600 text-white',
    category: 'Denpasar, Bali • Djiwadji Foundation',
    description: 'Potret terkini saat ini di Denpasar, Bali bersama Djiwadji Foundation dalam aktivitas kerja dan kolaborasi sosial profesional.',
    rotation: 'rotate-2',
    tape: 'washi-tape-purple',
    tapePosition: '-top-3 right-10 w-24 h-5 -rotate-1',
  },
]

export const CV_PDF_URL = '/CV-Elga-Alfareza-SKom.pdf'

export const CERTIFICATES_DATA = [
  {
    id: 'cert-komdigi-data-scientist',
    title: 'Data Scientist Supervisor - Nasional',
    issuer: 'Komdigi (Digital Talent Academy 2026)',
    category: 'Data Science & ML',
    credentialId: '21211994840-2417/DTA/BLSDM.Komdigi/2026',
    issuedDate: '7 Desember 2026',
    duration: '20 Jam Pelatihan (Feb–Des 2026)',
    icon: 'fa-solid fa-magnifying-glass-chart',
    iconBg: 'bg-sky-100 text-sky-700',
    categoryColor: 'text-sky-700',
    url: null,
    localPdfUrl: null,
    providerName: 'Komdigi (Digital Talent Academy)',
    isNew: true,
    previewImage: '/assets/certificates/cert-komdigi-data-scientist.webp',
    imageWidth: 1200,
    imageHeight: 849,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-komdigi-data-scientist.webp',
        width: 1200,
        height: 849,
      },
      {
        label: 'Halaman 2 — Materi (20 JP)',
        url: '/assets/certificates/cert-komdigi-data-scientist-p2.webp',
        width: 1200,
        height: 849,
      },
    ],
    syllabus: [
      'Data Screening (3 JP)',
      'Objek Data: Dasar Analisis (3 JP)',
      'Konstruksi & Dokumentasi (2 JP)',
      'Strategi Perancangan Model (6 JP)',
      'Penerapan Pemodelan (3 JP)',
      'Evaluasi Hasil Pemodelan (3 JP)',
    ],
  },
  {
    id: 'cert-google-ai',
    title: 'Google AI Professional',
    issuer: 'Coursera x Google (7 Kursus)',
    category: 'Artificial Intelligence',
    credentialId: 'LJSDQ0ASEAVR • Course: 7ZDKDZ0WOIHA',
    issuedDate: '19 Agustus 2026',
    duration: '7 Courses Specialization',
    icon: 'fa-brands fa-google',
    iconBg: 'bg-purple-100 text-purple-700',
    categoryColor: 'text-purple-700',
    url: 'https://coursera.org/verify/professional-cert/LJSDQ0ASEAVR',
    localPdfUrl: null,
    providerName: 'Coursera x Google',
    previewImage: '/assets/certificates/cert-google-ai.webp',
    imageWidth: 1200,
    imageHeight: 928,
    pages: [
      {
        label: 'Sertifikat Resmi',
        url: '/assets/certificates/cert-google-ai.webp',
        width: 1200,
        height: 928,
      },
    ],
    syllabus: [
      'AI Fundamentals',
      'AI for Brainstorming and Planning',
      'AI for Research and Insights',
      'AI for Writing and Communicating',
      'AI for Content Creation',
      'AI for Data Analysis',
      'AI for App Building',
    ],
  },
  {
    id: 'cert-huawei-ai',
    title: 'Fundamental AI - DEX',
    issuer: 'Komdigi x Huawei (DTA 2026)',
    category: 'AI Infrastructure',
    credentialId: '21212611840-549/DTA/BLSDM.Komdigi/2026',
    issuedDate: '12 Agustus 2026',
    duration: '19 Jam Pelatihan (BSrE)',
    icon: 'fa-solid fa-robot',
    iconBg: 'bg-indigo-100 text-indigo-700',
    categoryColor: 'text-indigo-700',
    url: null,
    localPdfUrl: null,
    providerName: 'Komdigi x Huawei',
    previewImage: '/assets/certificates/cert-huawei-ai.webp',
    imageWidth: 1200,
    imageHeight: 849,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-huawei-ai.webp',
        width: 1200,
        height: 849,
      },
      {
        label: 'Halaman 2 — Materi (19 JP)',
        url: '/assets/certificates/cert-huawei-ai-p2.webp',
        width: 1200,
        height: 849,
      },
    ],
  },
  {
    id: 'cert-google-dasar-ai',
    title: 'Pengenalan Dasar AI - DEX',
    issuer: 'Komdigi x Google (DTA 2026)',
    category: 'Machine Learning',
    credentialId: '21212840840-303/DTA/BLSDM.Komdigi/2026',
    issuedDate: '11 Agustus 2026',
    duration: '9 Jam Pelatihan (BSrE)',
    icon: 'fa-solid fa-lightbulb',
    iconBg: 'bg-purple-100 text-purple-700',
    categoryColor: 'text-purple-700',
    url: null,
    localPdfUrl: null,
    providerName: 'Komdigi x Google',
    previewImage: '/assets/certificates/cert-google-dasar-ai.webp',
    imageWidth: 1200,
    imageHeight: 849,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-google-dasar-ai.webp',
        width: 1200,
        height: 849,
      },
      {
        label: 'Halaman 2 — Materi (9 JP)',
        url: '/assets/certificates/cert-google-dasar-ai-p2.webp',
        width: 1200,
        height: 849,
      },
    ],
  },
  {
    id: 'cert-bpvp-spreadsheet',
    title: 'Membuat Lembar Sebar (Spreadsheet) Tingkat Dasar',
    issuer: 'BPVP Belitung Kemnaker RI',
    category: 'Excel & Data Prep',
    credentialId: '260717D13785AB',
    issuedDate: '15–16 Juli 2026',
    duration: '20 Jam Pelatihan',
    icon: 'fa-solid fa-table-cells',
    iconBg: 'bg-emerald-100 text-emerald-700',
    categoryColor: 'text-emerald-700',
    url: null,
    localPdfUrl: null,
    providerName: 'BPVP Belitung Kemnaker RI',
    addressRedacted: true,
    previewImage: '/assets/certificates/cert-bpvp-spreadsheet.webp',
    imageWidth: 900,
    imageHeight: 1273,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-bpvp-spreadsheet.webp',
        width: 900,
        height: 1273,
      },
      {
        label: 'Halaman 2 — Unit Kompetensi',
        url: '/assets/certificates/cert-bpvp-spreadsheet-p2.webp',
        width: 900,
        height: 1273,
      },
    ],
  },
  {
    id: 'cert-bpvp-k3',
    title: 'K3: Pengenalan HIRA & JSA',
    issuer: 'BPVP Belitung Kemnaker RI',
    category: 'Safety & Compliance',
    credentialId: '26051847786E21',
    issuedDate: '18 Mei 2026',
    duration: '10 Jam Pelatihan',
    icon: 'fa-solid fa-shield-halved',
    iconBg: 'bg-amber-100 text-amber-700',
    categoryColor: 'text-amber-700',
    url: null,
    localPdfUrl: null,
    providerName: 'BPVP Belitung Kemnaker RI',
    addressRedacted: true,
    previewImage: '/assets/certificates/cert-bpvp-k3.webp',
    imageWidth: 900,
    imageHeight: 1273,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-bpvp-k3.webp',
        width: 900,
        height: 1273,
      },
      {
        label: 'Halaman 2 — Unit Kompetensi',
        url: '/assets/certificates/cert-bpvp-k3-p2.webp',
        width: 900,
        height: 1273,
      },
    ],
  },
  {
    id: 'cert-bpvp-toefl',
    title: 'TOEFL 102: ITP Listening Section',
    issuer: 'BPVP Bandung Barat Kemnaker RI',
    category: 'Professional English',
    credentialId: '26070147DD8F8F',
    issuedDate: '30 Juni 2026',
    duration: '10 Jam Pelatihan',
    icon: 'fa-solid fa-language',
    iconBg: 'bg-blue-100 text-blue-700',
    categoryColor: 'text-blue-700',
    url: null,
    localPdfUrl: null,
    providerName: 'BPVP Bandung Barat Kemnaker RI',
    addressRedacted: true,
    previewImage: '/assets/certificates/cert-bpvp-toefl.webp',
    imageWidth: 900,
    imageHeight: 1273,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-bpvp-toefl.webp',
        width: 900,
        height: 1273,
      },
      {
        label: 'Halaman 2 — Unit Kompetensi',
        url: '/assets/certificates/cert-bpvp-toefl-p2.webp',
        width: 900,
        height: 1273,
      },
    ],
  },
  {
    id: 'cert-kampus-mengajar',
    title: 'Kampus Mengajar Angkatan 7',
    issuer: 'Kemendikbudristek RI (MBKM)',
    category: 'Leadership & Pedagogy',
    credentialId: 'SMPN 20 Mataram • 20 SKS',
    issuedDate: '26 Juni 2024',
    duration: '922 Jam (Feb–Jun 2024)',
    icon: 'fa-solid fa-award',
    iconBg: 'bg-indigo-100 text-indigo-700',
    categoryColor: 'text-indigo-700',
    url: null,
    localPdfUrl: null,
    providerName: 'Kemendikbudristek RI',
    previewImage: '/assets/certificates/cert-kampus-mengajar.webp',
    imageWidth: 1200,
    imageHeight: 849,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-kampus-mengajar.webp',
        width: 1200,
        height: 849,
      },
      {
        label: 'Halaman 2 — Daftar Kegiatan (922 Jam)',
        url: '/assets/certificates/cert-kampus-mengajar-p2.webp',
        width: 1200,
        height: 849,
      },
    ],
  },
  {
    id: 'cert-komdigi-copywriting',
    title: 'Copywriting AI Untuk Iklan Digital',
    issuer: 'Komdigi (Micro Skill DTS 2026)',
    category: 'Generative AI Ops',
    credentialId: '2299829850-12595/MS/BLSDM.Komdigi/2026',
    issuedDate: '25 Juli 2026',
    duration: '2 Jam Pelatihan (Micro Skill)',
    icon: 'fa-solid fa-wand-magic-sparkles',
    iconBg: 'bg-purple-100 text-purple-700',
    categoryColor: 'text-purple-700',
    url: null,
    localPdfUrl: null,
    providerName: 'Komdigi (Micro Skill DTS 2026)',
    previewImage: '/assets/certificates/cert-komdigi-copywriting.webp',
    imageWidth: 1200,
    imageHeight: 849,
    pages: [
      {
        label: 'Halaman 1 — Sertifikat',
        url: '/assets/certificates/cert-komdigi-copywriting.webp',
        width: 1200,
        height: 849,
      },
      {
        label: 'Halaman 2 — Materi (2 JP)',
        url: '/assets/certificates/cert-komdigi-copywriting-p2.webp',
        width: 1200,
        height: 849,
      },
    ],
    syllabus: [
      'Prinsip Dasar Copywriting',
      '3 Detik Awal yang Menarik',
      'Teknik Storytelling AI Dalam Iklan',
      'CTA Efektif, Efek Positif',
      'AI Untuk Copywriting',
    ],
  },
]

export const CREATIVE_CRAFT_ITEMS = [
  {
    id: 'craft-photoshop',
    tool: 'Adobe Photoshop',
    badge: 'Visual Asset & Retouching',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
    iconBg: 'from-[#001e36] to-[#000814] border-sky-400/50 text-sky-400',
    iconText: 'Ps',
    title: 'Cutout, Compositing & UI Visual Assets',
    descId: 'Produksi aset grafis beresolusi tinggi: isolasi subjek bersih (cutout studio), color grading potret, tekstur kertas sobek/washi tape scrapbook, ornamen adat digital, serta thumbnail konten.',
    descEn: 'High-resolution visual asset production: clean studio cutouts, portrait color grading, custom torn-paper/washi-tape textures, cultural ornament graphics, and content thumbnails.',
    proofTags: ['Hero Cutout & Paint Splash', 'Ornamen Adat Bugis-Sumbawa', 'Tema Kapal One Piece UI'],
    relatedProjectId: 'wedding-invitation',
  },
  {
    id: 'craft-video-ai',
    tool: 'Premiere / CapCut / Remotion',
    badge: 'Video Editing & 3D Story',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
    iconClass: 'fa-solid fa-clapperboard',
    iconBg: 'from-rose-600 to-pink-800 border-rose-400/50 text-white',
    title: 'Animasi 3D, Sejarah & Short-Form Video',
    descId: 'Produksi & editing video cerita animasi 3D Sejarah & Budaya Indonesia di TikTok @ur_bigboz (12.2K+ pengikut, 115.7K+ suka), pacing hook 3 detik, sinkronisasi voice-over & subtitle, serta render 9:16 via Remotion & FFmpeg.',
    descEn: '3D animated storytelling & short-form video editing on TikTok @ur_bigboz (12.2K+ followers, 115.7K+ likes), covering Indonesian history & cultural series, 3-second hook pacing, VO/subtitle sync, and 9:16 pipelines.',
    proofTags: ['@ur_bigboz (12.2K Followers)', '115.7K+ Total Likes', 'Up to 27.9K Views'],
    externalUrl: 'https://www.tiktok.com/@ur_bigboz',
    externalLabelId: 'Tonton Hasil Editing (@ur_bigboz)',
    externalLabelEn: 'Watch Edits on TikTok (@ur_bigboz)',
    relatedProjectId: 'tiktok-copilot',
  },
  {
    id: 'craft-stream-ui',
    tool: 'HTML5 Canvas & Web Audio',
    badge: 'Interactive Broadcast Visuals',
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
    iconClass: 'fa-solid fa-photo-film',
    iconBg: 'from-purple-800 to-indigo-950 border-purple-400/50 text-purple-200',
    title: 'OBS Stream Overlay & Interactive Print Motion',
    descId: 'Perancangan overlay live streaming OBS 9:16 real-time lengkap dengan animasi head printer mekanikal pada HTML5 Canvas, efek partikel kilau, dan komposisi sound FX multi-channel.',
    descEn: 'Real-time 9:16 OBS broadcast overlays featuring mechanical print-head animations on HTML5 Canvas, glow particle effects, and multi-channel sound FX design.',
    proofTags: ['OBS Browser Overlay 9:16', 'Canvas 2D Animation', 'Sound FX Mixing'],
    relatedProjectId: 'tiktok-live-printer',
  },
]

export const UI_COPY = {
  id: {
    skipLink: 'Lewati ke konten utama',
    nav: [
      { id: 'hero', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'research', label: 'Research' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'books', label: 'Books' },
      { id: 'certifications', label: 'Certificates' },
      { id: 'contact', label: 'Contact' },
    ],
    heroBio:
      'Lulusan S1 Ilmu Komputer Universitas Bumigora (IPK 3.76 / 4.00 Cum Laude). Berfokus sebagai Full Stack Developer, perancangan visual dengan Adobe Photoshop, produksi Video Editing, operasional infrastruktur SIM Bank & uCloudlink Cloud SIM BMS skala live, serta riset Computer Vision terakreditasi SINTA 4.',
    exploreCta: 'Explore My Work',
    contactCta: 'Hubungi Saya',
    cvCta: 'Unduh CV (PDF)',
    projectsTitle: 'Selected Works',
    projectsSub:
      'Aplikasi web Full Stack, terminal fintech kuantitatif, otomasi AI & video, serta riset Machine Learning yang telah dirancang & diimplementasikan oleh Elga Alfareza.',
    filterTabs: [
      { id: 'all', label: 'Semua Karya' },
      { id: 'fullstack', label: 'Full Stack Web' },
      { id: 'ai', label: 'AI & Riset' },
      { id: 'fintech', label: 'Fintech & Trading' },
      { id: 'creative', label: 'Multimedia & Interaktif' },
    ],
    creativeHeading: 'Creative Craft: Adobe Photoshop & Video Editing',
    creativeSub:
      'Sinergi rekayasa kode dan produksi visual multimedia yang diterapkan langsung dalam aset antarmuka, video vertikal 9:16, dan overlay interaktif:',
    experienceTitle: 'Experience',
    experienceSub:
      'Rekam jejak kontribusi dalam operasional sistem, kualitas perangkat, data, dan edukasi',
    researchBadge: 'Inovasi, Riset & Publikasi Akademik',
    researchTitle: 'Hasil Penelitian AI & Publikasi Ilmiah',
    researchSub:
      'Dedikasi riset terstruktur dalam implementasi Convolutional Neural Networks untuk preservasi digital manuskrip aksara tradisional Sasak dan komputasi cerdas.',
    gallerySub:
      'Potret momen wisuda resmi, pengabdian Kampus Mengajar 7 di SMPN 20 Mataram, lomba maraton UNRAM Run, mendaki alam, hingga aktivitas terkini di Denpasar, Bali:',
    booksSub:
      'Buku-buku yang membentuk etos kerja, ketangguhan mental operasional, dan kepemilikan rekayasa sistem yang saya terapkan dalam setiap proyek teknologi:',
    certHeading: 'Sertifikasi & Pelatihan Profesional',
    certSub:
      'Pratinjau langsung gambar sertifikat resmi yang telah diraih. Klik sertifikat mana saja untuk memperbesar tampilan, melihat halaman materi (2 JP–20 JP), atau verifikasi kredensial.',
    contactTitle: 'Siap Berkolaborasi Bersama Elga',
    contactSub:
      'Terbuka untuk peluang karir Full Stack Developer, Photoshop & Video Editor, IT Operations Officer, System / Database Operator, AI / ML Engineer, maupun kolaborasi proyek teknologi.',
    formHeading: 'Kirim Pesan Langsung ke Gmail',
    formSub: 'Isi formulir di bawah ini untuk mendiskusikan rekrutmen, kolaborasi proyek, atau permintaan demo live.',
  },
  en: {
    skipLink: 'Skip to main content',
    nav: [
      { id: 'hero', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'research', label: 'Research' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'books', label: 'Books' },
      { id: 'certifications', label: 'Certificates' },
      { id: 'contact', label: 'Contact' },
    ],
    heroBio:
      'Computer Science graduate from Universitas Bumigora (GPA 3.76 / 4.00 Cum Laude). Focused on Full Stack Web Development, visual design with Adobe Photoshop, Video Editing production, live SIM Bank & uCloudlink Cloud SIM BMS operations, and SINTA 4 accredited Computer Vision research.',
    exploreCta: 'Explore My Work',
    contactCta: 'Contact Me',
    cvCta: 'Download Resume (PDF)',
    projectsTitle: 'Selected Works',
    projectsSub:
      'Full Stack web applications, quantitative fintech terminals, AI & video automation tools, and Machine Learning research engineered by Elga Alfareza.',
    filterTabs: [
      { id: 'all', label: 'All Projects' },
      { id: 'fullstack', label: 'Full Stack Web' },
      { id: 'ai', label: 'AI & Research' },
      { id: 'fintech', label: 'Fintech & Trading' },
      { id: 'creative', label: 'Multimedia & Interactive' },
    ],
    creativeHeading: 'Creative Craft: Adobe Photoshop & Video Editing',
    creativeSub:
      'Combining software engineering with hands-on visual asset design, 9:16 vertical video pipelines, and real-time broadcast overlays:',
    experienceTitle: 'Experience',
    experienceSub:
      'Track record in system operations, hardware/software quality control, data digitization, and technology education',
    researchBadge: 'Innovation, Research & Academic Publications',
    researchTitle: 'AI Research & Scientific Publications',
    researchSub:
      'Structured research implementing Convolutional Neural Networks for digital preservation of traditional Sasak manuscripts and intelligent computing.',
    gallerySub:
      'Snapshots from university graduation, Kampus Mengajar 7 school service, UNRAM Run marathons, mountain hiking, and recent moments in Denpasar, Bali:',
    booksSub:
      'Books shaping my engineering discipline, operational resilience, and full system ownership across every software project:',
    certHeading: 'Professional Certifications & Training',
    certSub:
      'Direct visual previews of verified certificates. Click any certificate card to zoom in, inspect page-2 syllabus/competencies, or verify credential IDs.',
    contactTitle: "Let's Build & Collaborate",
    contactSub:
      'Open to Full-Time roles and project collaborations in Full Stack Development, Photoshop & Video Editing, IT Operations, System/Database Administration, and AI/ML Engineering.',
    formHeading: 'Send a Direct Message',
    formSub: 'Fill out the form below to discuss hiring opportunities, project collaborations, or a live system walkthrough.',
  },
}
