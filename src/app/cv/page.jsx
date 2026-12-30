'use client'

import Link from 'next/link'
import { CV_PDF_URL, EMAIL_ADDRESS, GITHUB_URL, LINKEDIN_URL, TIKTOK_URL, WHATSAPP_URL } from '@/data/portfolioData'

export default function OnlineCvPage() {
  return (
    <div className="min-h-screen bg-[#FBF7EE] py-8 px-4 sm:px-6 print:bg-white print:p-0">
      {/* Action Bar */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-900 font-bold text-xs px-4 py-2.5 rounded-full border border-purple-200 shadow-sm transition"
        >
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          <span>Kembali ke Portofolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-slate-900 font-bold text-xs px-4 py-2.5 rounded-full border border-stone-300 shadow-sm transition cursor-pointer"
          >
            <i className="fa-solid fa-print text-purple-700" aria-hidden="true" />
            <span>Cetak / Save as PDF</span>
          </button>
          <a
            href={CV_PDF_URL}
            download="CV-Elga-Alfareza-SKom.pdf"
            className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-md transition"
          >
            <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
            <span>Unduh PDF Resmi</span>
          </a>
        </div>
      </div>

      {/* ATS CV Sheet */}
      <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-stone-200 p-6 sm:p-10 text-slate-800 print:shadow-none print:border-0 print:p-0">
        <header className="border-b-2 border-purple-800 pb-4 mb-6 print:pb-2 print:mb-2.5 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 print:flex-row print:items-center print:gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight print:text-xl">
              ELGA ALFAREZA, S.Kom.
            </h1>
            <p className="text-sm sm:text-base font-bold text-purple-800 mt-1 print:text-[11px] print:mt-0.5">
              IT Support &amp; System Operations (SIM Bank / uCloudlink BMS) • Full Stack Developer • Data Science &amp; AI
            </p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600 print:mt-0.5 print:text-[9.5px] print:gap-x-2">
              <span>Denpasar, Bali (Asal: Sumbawa Besar, NTB) • WITA</span>
              <span>|</span>
              <span>+62 852-3820-8849</span>
              <span>|</span>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="text-blue-700 hover:underline">
                {EMAIL_ADDRESS}
              </a>
              <span>|</span>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                linkedin.com/in/elga-alfareza
              </a>
              <span>|</span>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                github.com/ElgaAlfarza
              </a>
              <span>|</span>
              <a
                href="https://my-portofolio-blond-gamma.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                my-portofolio-blond-gamma.vercel.app
              </a>
            </div>
          </div>

          <div className="shrink-0 w-24 sm:w-[92px] print:w-[68px] aspect-[785/949] rounded-xl overflow-clip border-2 border-purple-200 shadow-sm bg-white print:rounded-lg print:border print:border-slate-300 print:shadow-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/elga-cv-photo.webp"
              alt="Pas foto resmi Elga Alfareza, S.Kom."
              width={785}
              height={949}
              fetchPriority="high"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </header>

        <section className="mb-5 print:mb-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-purple-800 border-b border-slate-200 pb-1 mb-2 print:text-[10px] print:pb-0.5 print:mb-1">
            Ringkasan Profil
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-700 print:text-[9.8px] print:leading-tight">
            Lulusan S1 Ilmu Komputer Universitas Bumigora (<strong>IPK 3.76 / 4.00 — Cum Laude</strong>) dengan sekitar <strong>1,5 tahun pengalaman kerja</strong> di bidang operasional IT dan administrasi data: pengelolaan infrastruktur <strong>SIM Bank &amp; Cloud SIM berbasis uCloudlink BMS</strong> skala live (4 slot berkapasitas ±700 kartu SIM/slot, rotasi 2–3 slot/hari), Quality Control (QC) software &amp; hardware hingga 30 unit/hari, serta rekonsiliasi data inventori. Berpengalaman pula mengembangkan aplikasi web Full Stack (Next.js, React, TypeScript, Node.js, Python), riset Machine Learning terpublikasi Jurnal SINTA 4, serta produksi kreatif Adobe Photoshop &amp; Video Editing.
          </p>
        </section>

        <section className="mb-5 print:mb-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-purple-800 border-b border-slate-200 pb-1 mb-2.5 print:text-[10px] print:pb-0.5 print:mb-1">
            Pengalaman Kerja &amp; Program
          </h2>
          <div className="space-y-3 text-xs text-slate-700 print:space-y-1.5 print:text-[9.6px] print:leading-tight">
            <div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>System Operator Officer (SIM Bank &amp; uCloudlink BMS) — PT Rajawali</span>
                <span className="text-slate-500">Apr 2026 – Sekarang</span>
              </div>
              <ul className="list-disc ml-5 mt-1 space-y-0.5 print:mt-0.5 print:space-y-0">
                <li>Mengoperasikan, mengontrol, dan memelihara infrastruktur <strong>4 slot SIM Bank</strong> skala <em>live</em> melalui platform manajemen terpusat <strong>uCloudlink Cloud SIM BMS</strong> untuk menjaga stabilitas koneksi dan kesiapan pool layanan.</li>
                <li>Menjalankan pemasangan fisik, aktivasi, dan rotasi kartu SIM berkapasitas <strong>±700 kartu per slot</strong> dengan rutinitas pengisian <strong>2–3 slot per hari (±1.400–2.100 kartu SIM/hari)</strong> guna menjaga ketersediaan stok pool aktif.</li>
                <li>Memantau status slot/ICCID, kualitas sinyal, serta melakukan sinkronisasi dan rekonsiliasi inventori antara portal uCloudlink BMS dan spreadsheet sekaligus menangani <em>troubleshooting</em> kendala kartu, slot, maupun jaringan harian.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>Staff Operasional &amp; Quality Control (QC) — CV Sinar Mutiara Bali</span>
                <span className="text-slate-500">Nov 2025 – Mar 2026</span>
              </div>
              <ul className="list-disc ml-5 mt-1 space-y-0.5 print:mt-0.5 print:space-y-0">
                <li>Melaksanakan inspeksi Quality Control (QC) software dan hardware rata-rata <strong>30 unit per hari</strong> untuk menentukan kelayakan unit sebelum dijual/didistribusikan serta penerapan standar K3.</li>
                <li>Mengelola penerimaan dan pengeluaran barang dari penyuplai hingga transaksi akhir, serta menyelaraskan pencatatan pergerakan stok dengan hasil QC.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>Computer Operator — IPHI (Ikatan Persaudaraan Haji Indonesia)</span>
                <span className="text-slate-500">Feb 2025 – Agu 2025</span>
              </div>
              <ul className="list-disc ml-5 mt-1 space-y-0.5 print:mt-0.5 print:space-y-0">
                <li>Mengelola pendataan digital calon jemaah haji, arsip logistik 2025, penyusunan surat masuk/keluar, verifikasi bukti transaksi keuangan, serta pelaporan administrasi operasional.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-900">
                <span>Kampus Mengajar Angkatan 7 — Kemendikbudristek RI (SMP Negeri 20 Mataram)</span>
                <span className="text-slate-500">Feb 2024 – Jun 2024 (922 Jam / 20 SKS)</span>
              </div>
              <ul className="list-disc ml-5 mt-1 space-y-0.5 print:mt-0.5 print:space-y-0">
                <li>Mendampingi digitalisasi administrasi pembelajaran, Asesmen Kompetensi Minimum (AKM Kelas), serta program literasi dan numerasi siswa.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-5 print:mb-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-purple-800 border-b border-slate-200 pb-1 mb-2 print:text-[10px] print:pb-0.5 print:mb-1">
            Proyek Teknologi Pilihan
          </h2>
          <div className="space-y-2 text-xs text-slate-700 print:space-y-1 print:text-[9.6px] print:leading-tight">
            <div>
              <span className="font-bold text-slate-900">MINEGATE — Mining Vehicle Gate Management System</span>{' '}
              <span className="font-mono text-[11px] text-purple-800 print:text-[9px]">(Next.js 14 • TypeScript • Google Sheets API v4 • RBAC)</span>
              <p>Portal kontrol pos gerbang &amp; logistik armada tambang dengan RBAC 3-tingkat (JWT HttpOnly), Hard-Blocker K3 otomatis, deteksi armada overstay &gt;8 jam real-time, dan unit test Vitest.</p>
            </div>
            <div>
              <span className="font-bold text-slate-900">FinexTrade — Quantitative Algorithmic Trading &amp; Risk Terminal</span>{' '}
              <span className="font-mono text-[11px] text-purple-800 print:text-[9px]">(Python • FastAPI • MT5 Direct IPC • SQLite3 • Pytest 38/38)</span>
              <p>Terminal trading deterministik dengan Persistent Daily Circuit Breaker (-3.0R), Monotonic Profit Lock, Fail-Closed News Shield, dan evaluasi walk-forward out-of-sample pada 25.000 candle XAUUSD M5.</p>
            </div>
            <div>
              <span className="font-bold text-slate-900">BigBoz Finance PWA, Co-Pilot TikTok AI &amp; Album Kenangan Nakama</span>{' '}
              <span className="font-mono text-[11px] text-purple-800 print:text-[9px]">(React • Remotion • Gemini AI • Dexie IndexedDB • Supabase)</span>
              <p>PWA keuangan dengan input suara Bahasa Indonesia, pelacak DTI, dan sinkronisasi Google Sheets; dashboard video vertikal 9:16 AI; serta lemari foto keluarga ramah lansia.</p>
            </div>
          </div>
        </section>

        <section className="mb-5 print:mb-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-purple-800 border-b border-slate-200 pb-1 mb-2 print:text-[10px] print:pb-0.5 print:mb-1">
            Pendidikan &amp; Publikasi
          </h2>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
            <h3 className="font-bold text-sm text-slate-900 print:text-[10.5px]">
              Universitas Bumigora — S1 Ilmu Komputer (S.Kom.)
            </h3>
            <span className="text-xs font-semibold text-slate-500 print:text-[9.5px]">Lulus 2024 • IPK 3.76 / 4.00 (Cum Laude)</span>
          </div>
          <ul className="list-disc ml-5 mt-1.5 space-y-1 text-xs text-slate-700 print:mt-0.5 print:space-y-0 print:text-[9.5px] print:leading-tight">
            <li>
              <strong>Skripsi:</strong> Perbandingan Performa Algoritma Support Vector Machine, Logistic Regression dan Random Forest dalam Klasifikasi Penyakit Diabetes.
            </li>
            <li>
              <strong>Publikasi Jurnal SINTA 4 &amp; Buku Ber-ISBN:</strong> Penulis utama riset Deep Learning CNN (VGG16/VGG19, akurasi 94.6%) untuk klasifikasi citra Aksara Sasak serta penulis buku <em>&ldquo;Blueprint for Sasak Script Digitization&rdquo;</em> (Universitas Bumigora Press).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-purple-800 border-b border-slate-200 pb-1 mb-2 print:text-[10px] print:pb-0.5 print:mb-1">
            Sertifikasi &amp; Keahlian Terverifikasi
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 mb-3 print:grid-cols-2 print:gap-x-3 print:gap-y-0.5 print:text-[9.2px] print:leading-tight print:mb-1.5">
            <li>• <strong>Data Scientist Supervisor - Nasional</strong> — Komdigi DTA (20 JP • 21211994840-2417)</li>
            <li>• <strong>Google AI Professional</strong> — Coursera x Google (7 Kursus • ID: LJSDQ0ASEAVR)</li>
            <li>• <strong>Fundamental AI - DEX</strong> — Komdigi x Huawei (19 JP • 21212611840-549)</li>
            <li>• <strong>Pengenalan Dasar AI - DEX</strong> — Komdigi x Google (9 JP • 21212840840-303)</li>
            <li>• <strong>Membuat Lembar Sebar Tingkat Dasar</strong> — BPVP Belitung (20 JP • 260717D13785AB)</li>
            <li>• <strong>K3: Pengenalan HIRA &amp; JSA</strong> — BPVP Belitung Kemnaker RI (10 JP • 26051847786E21)</li>
            <li>• <strong>TOEFL 102: ITP Listening Section</strong> — BPVP Bandung Barat (10 JP • 26070147DD8F8F)</li>
            <li>• <strong>Kampus Mengajar Angkatan 7</strong> — Kemendikbudristek RI (Feb–Jun 2024)</li>
            <li>• <strong>Copywriting AI Untuk Iklan Digital</strong> — Komdigi Micro Skill (2 JP • 2299829850-12595)</li>
          </ul>
          <div className="space-y-1 text-xs text-slate-700 pt-2 border-t border-slate-200 print:space-y-0.5 print:pt-1 print:text-[9.3px] print:leading-tight">
            <p><strong>Data Science &amp; AI:</strong> Data Screening, Analisis Objek Data, Strategi Perancangan &amp; Evaluasi Model (Komdigi DTA), Python (FastAPI, TensorFlow/CNN, OpenCV, Pandas, Scikit-Learn)</p>
            <p><strong>Pengembangan Web:</strong> Next.js, React, TypeScript, JavaScript, Node.js, Git &amp; GitHub</p>
            <p><strong>Sistem &amp; Operasional:</strong> Infrastruktur SIM Bank &amp; Cloud SIM (uCloudlink BMS), manajemen &amp; rotasi pool kartu SIM massal, software &amp; hardware QC, troubleshooting perangkat &amp; jaringan, K3 (HIRA &amp; JSA)</p>
            <p><strong>Data &amp; Office:</strong> Microsoft Excel (rumus &amp; rekonsiliasi data — BPVP), Word, PowerPoint, Google Workspace, SQL / SQLite / IndexedDB</p>
            <p><strong>Multimedia Kreatif:</strong> Adobe Photoshop (desain aset &amp; retouching), Video Editing &amp; Animasi 3D (Premiere / CapCut / Remotion) — <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline font-semibold">tiktok.com/@ur_bigboz</a> (12.2K+ Followers)</p>
          </div>
        </section>
      </article>

      {/* Privacy Notice for Diploma & Transcript (hidden when printing) */}
      <div className="max-w-4xl mx-auto mt-6 p-4 sm:p-5 rounded-2xl bg-white border border-purple-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
            <i className="fa-solid fa-lock text-sm" aria-hidden="true" />
          </div>
          <div className="text-xs text-slate-700 leading-relaxed">
            <p className="font-bold text-slate-900">
              Dokumen Ijazah, Petikan Nilai &amp; Lampiran Resmi Tersedia dengan Persetujuan
            </p>
            <p className="mt-0.5 text-slate-600">
              Untuk menjaga keamanan data pribadi (NIK, NIM, &amp; alamat), hanya CV di atas yang tersedia untuk unduhan publik. Rekruter/HRD dapat meminta salinan Ijazah S.Kom., Petikan Nilai (IPK 3.76), Surat Pengalaman Kerja, maupun PDF sertifikat secara langsung melalui Elga.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent('Halo Elga, saya ingin memohon persetujuan unduh Ijazah & Petikan Nilai untuk keperluan verifikasi rekrutmen.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
          >
            <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
            <span>Minta via WhatsApp</span>
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
          >
            <i className="fa-regular fa-envelope" aria-hidden="true" />
            <span>Form Permintaan</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
