import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 paper-texture">
      <div className="relative max-w-md w-full bg-white rounded-3xl p-8 border-2 border-purple-200 shadow-2xl text-center">
        <div className="washi-tape-purple absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-5 -rotate-2" />
        <p className="font-display text-6xl font-black text-3d-purple">404</p>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 mt-3">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          Maaf, halaman yang kamu tuju tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm transition"
          >
            <i className="fa-solid fa-house" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-900 font-bold text-xs px-5 py-2.5 rounded-full border border-purple-300 transition"
          >
            <span>Lihat CV Online</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
