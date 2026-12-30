'use client'

import { useState, useEffect, useMemo } from 'react'
import PortfolioHeader from './PortfolioHeader'
import ContactFormSection from './ContactFormSection'
import {
  StudioModal,
  BookModal,
  GalleryLightboxModal,
  CertificateModal,
  ProjectModal,
  DocumentAccessModal,
} from './PortfolioModals'
import {
  EMAIL_ADDRESS,
  LINKEDIN_URL,
  GITHUB_URL,
  WHATSAPP_URL,
  TIKTOK_URL,
  CV_PDF_URL,
  FAVORITE_BOOKS,
  PROJECTS_DATA,
  ACTIVITY_PHOTOS,
  CERTIFICATES_DATA,
  CREATIVE_CRAFT_ITEMS,
  UI_COPY,
} from '@/data/portfolioData'

export default function ElgaMasterPortfolio() {
  const [lang, setLang] = useState('id')
  const [projectFilter, setProjectFilter] = useState('all')
  const [showStudioModal, setShowStudioModal] = useState(false)
  const [selectedBook, setSelectedBook] = useState(null)
  const [activePhotoIdx, setActivePhotoIdx] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedCert, setSelectedCert] = useState(null)
  const [docRequestState, setDocRequestState] = useState({
    open: false,
    docIds: ['ijazah', 'petikan-nilai'],
    note: '',
  })
  const [extraPhotos, setExtraPhotos] = useState([])
  const [copiedCitation, setCopiedCitation] = useState(null)

  const openDocumentRequest = (docIds = ['ijazah', 'petikan-nilai'], note = '') => {
    setDocRequestState({
      open: true,
      docIds: Array.isArray(docIds) && docIds.length > 0 ? docIds : ['ijazah', 'petikan-nilai'],
      note,
    })
  }

  const copy = UI_COPY[lang] || UI_COPY.id

  // Sync <html lang="..."> when switching ID/EN
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
  }, [lang])

  // Fetch optional dynamic photos uploaded via /admin (deduplicated against static gallery)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/photos', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((items) => {
        if (!Array.isArray(items) || items.length === 0) return
        const staticNames = new Set(
          ACTIVITY_PHOTOS.map((p) => p.url.split('/').pop()?.toLowerCase())
        )
        const rawFilenamePattern = /^(whatsapp[_ -]image|img[_ -]|screenshot|pxl_|dsc\d)/i
        const dynamic = items
          .filter((item) => {
            const name = (item.name || '').toLowerCase()
            const title = (item.alt || '').trim()
            const hasDescription = Boolean(item.description && item.description.trim())
            return (
              item.url &&
              title &&
              hasDescription &&
              !rawFilenamePattern.test(title) &&
              !name.includes('mask') &&
              !name.includes('face') &&
              !name.includes('spiderman') &&
              !staticNames.has(name)
            )
          })
          .map((item, idx) => ({
            id: `dyn-${item.id || idx}`,
            url: item.url,
            title: item.alt,
            tag: 'UPLOADED',
            tagColor: 'bg-purple-700 text-white',
            category: 'Dokumentasi Kegiatan',
            description: item.description.trim(),
            rotation: idx % 2 === 0 ? '-rotate-1' : 'rotate-1',
            tape: idx % 2 === 0 ? 'washi-tape-tan' : 'washi-tape-purple',
            tapePosition: '-top-3 left-10 w-24 h-5 rotate-1',
          }))
        setExtraPhotos(dynamic)
      })
      .catch(() => {
        // Ignore abort / unconfigured storage gracefully
      })
    return () => controller.abort()
  }, [])

  const allPhotos = useMemo(
    () => [...ACTIVITY_PHOTOS, ...extraPhotos],
    [extraPhotos]
  )

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS_DATA
    return PROJECTS_DATA.filter((p) =>
      (p.filterCategories || []).includes(projectFilter)
    )
  }, [projectFilter])

  const handleCopyCitation = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedCitation(key)
      setTimeout(() => setCopiedCitation(null), 2200)
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="relative min-h-screen bg-[#FBF7EE] text-slate-800 antialiased overflow-x-clip selection:bg-purple-300 selection:text-purple-950 font-sans">
      <PortfolioHeader
        lang={lang}
        setLang={setLang}
        navItems={copy.nav}
        copy={copy}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* ═════════════════════════════════════════════════════════════
           HERO SECTION (3D Typography & Cutout Portrait)
        ═════════════════════════════════════════════════════════════ */}
        <section
          className="relative pt-14 xl:pt-24 pb-20 sm:pb-28 overflow-hidden outline-none"
          id="hero"
          tabIndex={-1}
        >
          {/* Decorative Hand-drawn Scrapbook Doodles */}
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
            <div className="hidden xl:block absolute top-3 left-6 rotate-[-7deg] z-10">
              <div className="font-handwritten text-lg text-slate-700 leading-tight flex flex-col">
                <span className="flex items-center gap-1.5 text-purple-900 font-bold">
                  Dream it.
                  <i className="fa-solid fa-crown text-amber-400 text-sm rotate-12" />
                </span>
                <span className="text-purple-700 font-bold ml-2">Build it.</span>
                <span className="text-slate-800 ml-4 font-semibold">Innovate it ✨</span>
              </div>
              <svg className="w-16 h-4 text-purple-400 -mt-1 ml-3" fill="none" viewBox="0 0 100 20">
                <path d="M5 12 Q 50 2 95 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 3" />
              </svg>
            </div>

            <div className="absolute top-4 right-1/4 sm:right-1/3 hidden md:block rotate-6">
              <svg className="text-purple-600 w-28 h-20" fill="none" viewBox="0 0 140 90">
                <path d="M10 75 Q 60 15 120 20" fill="none" stroke="#8B5CF6" strokeDasharray="4 4" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M120 20 L102 36 L118 30 L132 14 Z" fill="#6D28D9" />
              </svg>
            </div>

            <div className="absolute top-6 right-6 sm:right-12 hidden sm:block rotate-12 z-10">
              <div className="relative bg-[#FAF7F2] border-2 border-dashed border-purple-400 px-3.5 py-1.5 rounded-2xl shadow-sm text-center">
                <p className="font-handwritten text-purple-900 font-bold text-sm sm:text-base leading-none">
                  Let&apos;s Code<br />Together! 🚀
                </p>
              </div>
            </div>

            <div className="hidden xl:block absolute top-[55%] left-3 text-purple-400 text-2xl font-handwritten opacity-60">✦</div>
            <div className="absolute bottom-16 left-12 text-amber-500 text-2xl font-handwritten hidden sm:block">👑</div>
            <div className="absolute top-1/3 right-4 sm:right-8 text-purple-600 text-4xl font-handwritten rotate-12">!!</div>
            <div className="absolute bottom-20 right-1/3 text-purple-300 text-2xl font-handwritten">~*</div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2 sm:pt-4">
              {/* Left Column */}
              <div className="lg:col-span-7 text-center lg:text-left relative z-20">
                <div className="inline-block relative">
                  <div className="washi-tape-tan absolute -top-3 left-6 sm:left-10 w-28 sm:w-36 h-5 -rotate-3 z-20 shadow-sm" />
                  <div className="washi-tape-purple absolute -top-2 right-4 w-20 h-4 rotate-3 z-20 opacity-80 shadow-sm" />
                  <div className="font-display tracking-tight font-black select-none pt-2">
                    <h1 className="text-6xl sm:text-7xl lg:text-8xl text-3d-purple uppercase leading-[0.88] drop-shadow-md">
                      PORT<br />FOLIO
                    </h1>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white px-5 sm:px-6 py-2.5 rounded-full shadow-lg border-2 border-purple-400/50 rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
                    <span className="font-extrabold text-sm sm:text-lg tracking-wide uppercase">Full Stack &amp;</span>
                    <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 bg-clip-text text-transparent font-black text-sm sm:text-lg uppercase">
                      AI Specialist
                    </span>
                    <span className="bg-purple-700/80 text-purple-200 text-xs px-2 py-0.5 rounded-full border border-purple-400/60 font-mono">
                      &lt;/&gt;
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-950 via-purple-900 to-pink-950 text-white px-4 py-2 rounded-full shadow-md border border-purple-300/40 text-xs sm:text-sm font-bold rotate-1 hover:rotate-0 transition-transform">
                    <i className="fa-solid fa-wand-magic-sparkles text-amber-300 text-xs" aria-hidden="true" />
                    <span>Photoshop &amp; Video Editor</span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-center lg:justify-start gap-2">
                  <span className="text-purple-400 font-handwritten text-2xl" aria-hidden="true">“</span>
                  <p className="font-handwritten text-xl sm:text-2xl text-purple-900 font-bold tracking-wide leading-tight">
                    Turning Ideas Into Digital Solutions.
                  </p>
                  <span className="text-purple-400 font-handwritten text-2xl" aria-hidden="true">”</span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-slate-700 font-medium">
                  <span className="font-handwritten text-lg sm:text-xl font-bold text-purple-900">Full Stack Developer</span>
                  <span className="text-purple-400 text-sm" aria-hidden="true">•</span>
                  <span className="font-handwritten text-lg sm:text-xl font-bold text-purple-900">Photoshop &amp; Video Editor</span>
                  <span className="text-purple-400 text-sm" aria-hidden="true">•</span>
                  <span className="font-handwritten text-lg sm:text-xl font-bold text-purple-900">AI &amp; Problem Solver</span>
                </div>

                <p className="mt-4 text-slate-600 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed">
                  {copy.heroBio}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                  <a
                    className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-800 text-white font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full shadow-puffy transition-all transform hover:-translate-y-1 hover:brightness-110 active:translate-y-0.5 active:shadow-puffy-sm"
                    href="#projects"
                  >
                    <span>{copy.exploreCta}</span>
                    <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                    </div>
                  </a>
                  <a
                    className="inline-flex items-center gap-2 bg-white/95 hover:bg-purple-50 text-purple-900 font-semibold text-sm sm:text-base px-5 sm:px-6 py-3.5 rounded-full border-2 border-purple-300 shadow-sm transition transform hover:-translate-y-0.5"
                    href={CV_PDF_URL}
                    download="CV-Elga-Alfareza-SKom.pdf"
                  >
                    <i className="fa-solid fa-file-arrow-down text-purple-700" aria-hidden="true" />
                    <span>{copy.cvCta}</span>
                  </a>
                  <a
                    className="inline-flex items-center gap-2 bg-white/80 hover:bg-purple-50 text-slate-800 font-semibold text-sm px-5 py-3.5 rounded-full border border-purple-200 shadow-sm transition"
                    href="#contact"
                  >
                    <i className="fa-regular fa-paper-plane text-purple-600" aria-hidden="true" />
                    <span>{copy.contactCta}</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap justify-center lg:justify-start items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-amber-50/80 text-amber-900 rounded-xl border border-amber-300 shadow-sm rotate-[-1deg]">
                    <span className="text-sm" aria-hidden="true">🏆</span> IPK 3.76 / 4.00 (Cum Laude)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-purple-50/80 text-purple-900 rounded-xl border border-purple-200 shadow-sm rotate-1">
                    <span className="text-sm" aria-hidden="true">🛡️</span> Google AI &amp; Komdigi Certified
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-emerald-50/80 text-emerald-900 rounded-xl border border-emerald-300 shadow-sm rotate-[-1deg]">
                    <span className="text-sm" aria-hidden="true">⭐</span> Penulis Jurnal SINTA 4
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-sky-50/80 text-sky-900 rounded-xl border border-sky-300 shadow-sm rotate-1">
                    <span className="text-sm" aria-hidden="true">🎨</span> Photoshop &amp; Video Editing
                  </span>
                </div>
              </div>

              {/* Right Column: Hero Cutout Visual (LCP Priority) */}
              <div className="lg:col-span-5 flex justify-center relative z-10">
                <div className="relative w-full max-w-md sm:max-w-lg flex flex-col items-center justify-center py-4 select-none">
                  <div className="absolute -inset-4 sm:-inset-8 flex items-center justify-center pointer-events-none select-none z-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/hero-paint-splash-transparent.webp"
                      alt=""
                      width={1024}
                      height={1024}
                      loading="eager"
                      className="w-[115%] h-[115%] max-w-[500px] object-contain drop-shadow-[0_20px_35px_rgba(76,29,149,0.35)] transform -rotate-2 hover:rotate-0 transition-transform duration-700"
                    />
                  </div>

                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-75" fill="none" viewBox="0 0 400 400" aria-hidden="true">
                    <path d="M40 120 Q120 70 210 90 T360 80" stroke="#c084fc" strokeDasharray="4 6" strokeLinecap="round" strokeWidth="2.5" />
                    <path d="M60 310 Q160 360 280 320 T360 340" stroke="#e9d5ff" strokeDasharray="8 6" strokeLinecap="round" strokeWidth="2" />
                  </svg>

                  <div className="washi-tape-purple absolute -top-4 left-8 sm:left-12 w-28 sm:w-32 h-6 -rotate-6 z-30 shadow-md" />
                  <div className="washi-tape-tan absolute -bottom-2 right-6 sm:right-10 w-24 h-4 -rotate-2 z-40 shadow-sm" />

                  <div className="relative z-20 flex flex-col items-center">
                    <div className="relative w-72 h-[22rem] sm:w-80 sm:h-[26rem] lg:w-96 lg:h-[28rem] flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-purple-600/30 via-amber-400/20 to-transparent blur-2xl" />

                      <button
                        type="button"
                        onClick={() => setShowStudioModal(true)}
                        aria-label="Lihat foto wisuda studio resmi Elga Alfareza"
                        className="relative z-20 h-full flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer focus-visible:rounded-2xl"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt="Elga Alfareza, S.Kom."
                          src="/assets/elga-halfbody-cutout.webp"
                          width={558}
                          height={756}
                          fetchPriority="high"
                          loading="eager"
                          className="h-full w-auto max-h-[22rem] sm:max-h-[26rem] lg:max-h-[28rem] object-contain drop-shadow-[0_25px_35px_rgba(46,8,84,0.55)] transform hover:scale-105 transition-transform duration-300"
                        />
                      </button>

                      <div className="absolute -top-3 -left-4 sm:-left-6 z-30 bg-purple-950/95 text-white font-mono text-xs px-3.5 py-1.5 rounded-full shadow-lg border border-purple-400/50 flex items-center gap-2 backdrop-blur-md rotate-[-4deg] pointer-events-none">
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                        <span className="font-sans font-bold text-white">System Developer &amp; AI</span>
                      </div>

                      <div className="absolute top-3 -right-4 sm:-right-6 z-30 bg-gradient-to-tr from-purple-800 to-indigo-700 text-white w-12 h-12 rounded-2xl flex items-center justify-center font-mono text-base font-bold shadow-xl border-2 border-white rotate-12 pointer-events-none" aria-hidden="true">
                        &lt;/&gt;
                      </div>

                      <div className="absolute bottom-10 sm:bottom-12 -left-3 sm:-left-6 z-30 bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-xl shadow-md border border-amber-300 flex items-center gap-1.5 rotate-[-2deg] pointer-events-none">
                        <i className="fa-solid fa-star text-slate-900" aria-hidden="true" />
                        <span>IPK 3.76 (Cum Laude)</span>
                      </div>

                      <div className="absolute bottom-10 sm:bottom-12 -right-3 sm:-right-6 z-30 bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-md border border-emerald-300/40 flex items-center gap-1.5 rotate-3 pointer-events-none">
                        <i className="fa-solid fa-book-bookmark" aria-hidden="true" />
                        <span>SINTA 4 Author</span>
                      </div>
                    </div>

                    <div className="-mt-9 sm:-mt-11 relative z-30 text-center">
                      <div className="relative bg-white/95 backdrop-blur-sm px-6 sm:px-7 pt-4 pb-3 rounded-2xl shadow-xl border-2 border-purple-200 -rotate-1 inline-block hover:rotate-0 transition-transform duration-300">
                        <div className="washi-tape-tan absolute -top-2.5 right-5 w-20 h-3.5 rotate-3 z-40 shadow-sm" />
                        <div className="washi-tape-purple absolute -top-2.5 left-5 w-16 h-3.5 -rotate-2 z-40 opacity-75" />

                        <p className="text-slate-900 font-extrabold text-lg sm:text-xl tracking-tight flex items-center justify-center gap-1.5">
                          <span>Elga Alfareza, S.Kom.</span>
                          <i className="fa-solid fa-circle-check text-purple-600 text-sm" aria-hidden="true" />
                        </p>
                        <p className="text-purple-900 font-semibold text-xs font-sans mt-0.5">
                          Universitas Bumigora | Full Stack Dev, Multimedia &amp; AI
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics Ticket Strip */}
            <div className="mt-12 pt-6 border-t border-purple-200/60 max-w-5xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="relative bg-white/95 p-4 rounded-xl border border-purple-200 shadow-paper -rotate-1 hover:rotate-0 transition-transform text-center group">
                  <div className="washi-tape-tan absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 rotate-1" />
                  <span className="font-display font-black text-3xl sm:text-4xl text-purple-900 group-hover:scale-105 transition-transform inline-block">3.76</span>
                  <span className="text-amber-600 text-xs font-bold block">/ 4.00</span>
                  <p className="text-slate-800 text-xs font-bold mt-1">IPK S1 Cum Laude</p>
                  <p className="text-[11px] text-slate-500">Univ. Bumigora (2024)</p>
                </div>

                <div className="relative bg-white/95 p-4 rounded-xl border border-purple-200 shadow-paper rotate-1 hover:rotate-0 transition-transform text-center group">
                  <div className="washi-tape-purple absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 -rotate-2" />
                  <span className="font-display font-black text-3xl sm:text-4xl text-purple-900 group-hover:scale-105 transition-transform inline-block">4 SLOT</span>
                  <span className="text-emerald-600 text-xs font-bold block">~700 SIM / SLOT</span>
                  <p className="text-slate-800 text-xs font-bold mt-1">SIM Bank &amp; Cloud SIM</p>
                  <p className="text-[11px] text-slate-500">PT Rajawali • uCloudlink BMS</p>
                </div>

                <div className="relative bg-white/95 p-4 rounded-xl border border-purple-200 shadow-paper -rotate-1 hover:rotate-0 transition-transform text-center group">
                  <div className="washi-tape-tan absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 rotate-2" />
                  <span className="font-display font-black text-3xl sm:text-4xl text-purple-900 group-hover:scale-105 transition-transform inline-block">SINTA 4</span>
                  <span className="text-purple-600 text-xs font-bold block">94.6% AKURASI</span>
                  <p className="text-slate-800 text-xs font-bold mt-1">Publikasi Riset Jurnal</p>
                  <p className="text-[11px] text-slate-500">CNN Aksara Sasak &amp; ISBN</p>
                </div>

                <div className="relative bg-white/95 p-4 rounded-xl border border-purple-200 shadow-paper rotate-1 hover:rotate-0 transition-transform text-center group">
                  <div className="washi-tape-purple absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 -rotate-1" />
                  <span className="font-display font-black text-3xl sm:text-4xl text-purple-900 group-hover:scale-105 transition-transform inline-block">9+</span>
                  <span className="text-indigo-600 text-xs font-bold block">VERIFIED</span>
                  <p className="text-slate-800 text-xs font-bold mt-1">Sertifikasi Profesional</p>
                  <p className="text-[11px] text-slate-500">Google AI, Komdigi, Kemnaker</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 1 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-hero-to-about.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           ABOUT & SKILLS SECTION
        ═════════════════════════════════════════════════════════════ */}
        <section className="relative py-14 bg-white outline-none" id="about" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Polaroid Bio Card */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setShowStudioModal(true)}
                  aria-label="Klik untuk melihat foto studio wisuda resmi"
                  className="relative w-full max-w-sm bg-white p-4 pt-5 pb-6 rounded-md shadow-polaroid border border-stone-200 -rotate-2 hover:rotate-0 transition-transform duration-300 cursor-pointer text-left"
                >
                  <div className="washi-tape-tan absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 rotate-1 z-20" />
                  <div className="relative bg-slate-900 rounded-sm overflow-hidden aspect-[4/5] flex flex-col items-center justify-center p-4 text-center border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/elga-id-portrait.webp"
                      alt="Elga Alfareza, S.Kom."
                      width={270}
                      height={337}
                      loading="lazy"
                      className="w-full h-full object-cover object-top filter contrast-110"
                    />
                    <div className="absolute bottom-2 right-2 bg-amber-400 text-slate-900 font-extrabold text-[10px] px-2 py-0.5 rounded shadow-sm">
                      IPK 3.76
                    </div>
                  </div>
                  <div className="mt-4 bg-[#fef08a] p-3 rounded-sm shadow-sm border border-yellow-300 -rotate-1">
                    <p className="font-handwritten text-slate-800 text-base font-bold text-center leading-tight">
                      Elga Alfareza, S.Kom. <br />
                      <span className="text-xs text-purple-900 font-sans font-semibold">
                        S1 Ilmu Komputer • Univ. Bumigora
                      </span>
                    </p>
                  </div>
                </button>

                {/* Contact Details Card */}
                <div className="mt-6 w-full max-w-sm bg-purple-50/70 p-4 rounded-2xl border border-purple-200/80 text-xs space-y-2.5 text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <i className="fa-solid fa-location-dot text-purple-700 w-4 text-center mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'id'
                        ? 'Denpasar, Bali (Asal: Sumbawa Besar, NTB)'
                        : 'Denpasar, Bali (Originally from Sumbawa Besar, NTB)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i className="fa-solid fa-envelope text-purple-700 w-4 text-center" aria-hidden="true" />
                    <a href={`mailto:${EMAIL_ADDRESS}`} className="truncate hover:underline">
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i className="fa-brands fa-whatsapp text-purple-700 w-4 text-center" aria-hidden="true" />
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      085238208849
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i className="fa-brands fa-linkedin text-purple-700 w-4 text-center" aria-hidden="true" />
                    <a className="text-purple-800 font-semibold hover:underline" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/elga-alfareza
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i className="fa-brands fa-github text-purple-700 w-4 text-center" aria-hidden="true" />
                    <a className="text-purple-800 font-semibold hover:underline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                      github.com/ElgaAlfarza
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <i className="fa-brands fa-tiktok text-purple-700 w-4 text-center" aria-hidden="true" />
                    <a className="text-purple-800 font-semibold hover:underline" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                      tiktok.com/@ur_bigboz (12.2K Followers)
                    </a>
                  </div>
                </div>
              </div>

              {/* Middle Column: About Me Bio */}
              <div className="lg:col-span-4 space-y-5">
                <div className="inline-block relative">
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="font-handwritten text-purple-700 text-4xl">About</span> Me
                    <span className="text-2xl text-purple-500" aria-hidden="true">✨</span>
                  </h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full mt-1" />
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-paper border border-purple-100 text-slate-700 text-sm leading-relaxed space-y-3">
                  <p>
                    Halo! Saya <strong>Elga Alfareza, S.Kom.</strong>, lulusan S1 Ilmu Komputer (
                    <span className="text-purple-800 font-bold">IPK 3.76 / 4.00 - Cum Laude</span>) dari{' '}
                    <strong>Universitas Bumigora</strong>, asli <strong>Sumbawa Besar, NTB</strong> yang saat ini berdomisili di{' '}
                    <strong>Denpasar, Bali</strong>. Saya berfokus sebagai{' '}
                    <strong>Full Stack Developer</strong> yang merancang aplikasi web modern dari frontend hingga backend, serta memiliki keahlian kreatif pada{' '}
                    <strong>Adobe Photoshop</strong> dan <strong>Video Editing</strong>.
                  </p>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Berpengalaman profesional dalam <strong>operasional SIM Bank &amp; Cloud SIM berbasis uCloudlink BMS skala live</strong> (pengelolaan 4 slot berkapasitas ±700 kartu SIM/slot dengan rotasi pengisian 2–3 slot per hari),{' '}
                    <strong>Quality Control (QC) perangkat lunak &amp; keras</strong>, serta pengembangan model{' '}
                    <strong>Data Science &amp; Deep Learning CNN</strong> untuk pengenalan aksara budaya yang terpublikasi di jurnal ilmiah terakreditasi nasional SINTA 4.
                  </p>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    Tersertifikasi resmi oleh <strong>Komdigi (Data Scientist Supervisor)</strong>, <strong>Google AI</strong>, dan{' '}
                    <strong>Kemnaker (BPVP)</strong>. Siap berkontribusi aktif dalam perancangan sistem web, analitik data &amp; AI, produksi media kreatif, dan operasional teknologi modern.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-stone-200 shadow-sm flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-700 text-white flex items-center justify-center shrink-0 text-base shadow-sm">
                      <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Education</h3>
                      <p className="text-xs text-purple-900 font-semibold">Universitas Bumigora (2024)</p>
                      <p className="text-[11px] text-slate-600">S1 Ilmu Komputer (S.Kom.) • IPK: 3.76 / 4.00 (Cum Laude)</p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Skripsi ML Klasifikasi Diabetes (SVM, Logistic Regression, Random Forest)
                      </p>
                      <button
                        type="button"
                        onClick={() => openDocumentRequest(['ijazah', 'petikan-nilai'])}
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-purple-800 hover:text-purple-950 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-1 rounded-lg transition cursor-pointer"
                      >
                        <i className="fa-solid fa-lock text-[10px]" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Ajukan Ijazah & Petikan Nilai' : 'Request Diploma & Transcript'}</span>
                      </button>
                    </div>
                  </div>
                  <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-stone-200 shadow-sm flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-700 text-white flex items-center justify-center shrink-0 text-base shadow-sm">
                      <i className="fa-solid fa-wand-magic-sparkles text-amber-300" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Specialization</h3>
                      <p className="text-xs text-purple-900 font-semibold">Full Stack, Data Science &amp; AI</p>
                      <p className="text-[11px] text-slate-600">
                        Full Stack Web, Data Science &amp; Modeling, SIM Bank (uCloudlink BMS), Adobe Photoshop, Video Editing, CNN Deep Learning
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Skills Matrix */}
              <div className="lg:col-span-4 space-y-3.5 outline-none" id="skills" tabIndex={-1}>
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-display font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="font-handwritten text-purple-700 text-4xl">Technical</span> Skills
                  </h2>
                  <span className="font-handwritten text-2xl text-purple-600 font-bold rotate-12" aria-hidden="true">!!</span>
                </div>
                <p className="text-xs text-slate-600">
                  Matriks keahlian Full Stack, multimedia kreatif (Photoshop &amp; Video), AI/ML, dan sistem server:
                </p>

                {/* Category 1 */}
                <div className="bg-white p-3 rounded-2xl shadow-paper border border-purple-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-900 mb-2 flex items-center gap-1.5">
                    <i className="fa-solid fa-layer-group text-purple-600" aria-hidden="true" /> Full Stack Web Development
                  </span>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-cyan-600 to-blue-800 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-brands fa-react" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">React / Next</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-yellow-500 to-amber-700 flex items-center justify-center text-slate-900 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-brands fa-js font-bold" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">JavaScript</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-900 to-purple-950 flex items-center justify-center text-amber-400 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-brands fa-python" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Python (API)</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-orange-600 to-red-700 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-brands fa-html5" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">HTML5 / REST</span>
                    </div>
                  </div>
                </div>

                {/* Category 2 */}
                <div className="bg-white p-3 rounded-2xl shadow-paper border border-purple-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-900 mb-2 flex items-center gap-1.5">
                    <i className="fa-solid fa-wand-magic-sparkles text-purple-600" aria-hidden="true" /> Desain Grafis &amp; Video Editing
                  </span>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#001e36] to-[#000814] border border-sky-400/50 flex items-center justify-center shadow-icon3d transition transform group-hover:scale-105">
                        <span className="font-sans font-black tracking-tighter text-sky-400 text-sm">Ps</span>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Photoshop</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-rose-600 to-pink-800 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-clapperboard" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Video Edit</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-amber-500 to-orange-700 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-palette" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Visual Asset</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-purple-800 to-indigo-950 flex items-center justify-center text-purple-200 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-photo-film" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Multimedia</span>
                    </div>
                  </div>
                </div>

                {/* Category 3 */}
                <div className="bg-white p-3 rounded-2xl shadow-paper border border-purple-100">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                      <i className="fa-solid fa-brain text-purple-600" aria-hidden="true" /> AI, Data Science &amp; ML
                    </span>
                    <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 border border-sky-200">
                      Komdigi DTA
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-sky-500 to-blue-800 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-magnifying-glass-chart" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Data Science</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-emerald-500 to-teal-800 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-filter" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Screening</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-violet-600 to-indigo-900 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-diagram-project" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Model Design</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-amber-500 to-orange-700 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-chart-column" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Model Eval</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-orange-500 to-amber-700 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-microchip" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">TensorFlow</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-purple-800 to-purple-950 flex items-center justify-center text-cyan-300 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-network-wired" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">CNN / VGG</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-blue-700 to-indigo-900 flex items-center justify-center text-sky-200 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-eye" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">OpenCV</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-rose-600 to-pink-900 flex items-center justify-center text-white text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-chart-line" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Streamlit</span>
                    </div>
                  </div>
                </div>

                {/* Category 4 */}
                <div className="bg-white p-3 rounded-2xl shadow-paper border border-purple-100">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                      <i className="fa-solid fa-server text-purple-600" aria-hidden="true" /> Systems &amp; IT Operations
                    </span>
                    <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                      uCloudlink BMS
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-violet-800 to-purple-950 flex items-center justify-center text-emerald-300 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-sim-card" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">SIM Bank</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-purple-900 to-slate-950 flex items-center justify-center text-fuchsia-300 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-vial-circle-check" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">QC Testing</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-900 to-purple-950 flex items-center justify-center text-orange-300 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">Hardware</span>
                    </div>
                    <div className="group flex flex-col items-center p-1.5 rounded-xl bg-slate-50 hover:bg-purple-50 transition border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-slate-800 to-indigo-950 flex items-center justify-center text-cyan-300 text-base shadow-icon3d transition transform group-hover:scale-105">
                        <i className="fa-solid fa-database" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-800 mt-1">SQL / DB</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50/70 p-3 rounded-2xl border border-purple-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <i className="fa-solid fa-magnifying-glass-chart text-sky-600" aria-hidden="true" /> Pandas &amp; Scikit-Learn
                  </span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <i className="fa-solid fa-table-cells text-emerald-600" aria-hidden="true" /> Excel (BPVP)
                  </span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <i className="fa-brands fa-git-alt text-orange-600" aria-hidden="true" /> Git &amp; GitHub
                  </span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <i className="fa-solid fa-scissors text-rose-600" aria-hidden="true" /> Premiere &amp; CapCut
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 2 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-about-to-experience.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           EXPERIENCE SECTION
        ═════════════════════════════════════════════════════════════ */}
        <section
          className="relative bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white py-16 overflow-hidden outline-none"
          id="experience"
          tabIndex={-1}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-block relative">
                <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-wide">
                  <span className="font-handwritten text-purple-300 text-4xl sm:text-5xl block sm:inline">
                    {copy.experienceTitle}
                  </span>
                </h2>
                <div className="w-32 h-1 bg-purple-500 mx-auto mt-2 rounded-full" />
              </div>
              <p className="text-purple-200/90 text-sm sm:text-base mt-2">{copy.experienceSub}</p>
              <div className="mt-2 font-handwritten text-purple-300 text-xl sm:text-2xl font-bold -rotate-2">
                ~ Keep Learning, Keep Growing ~
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              <div className="relative bg-white/5 border border-purple-500/30 hover:border-purple-400 p-5 rounded-2xl backdrop-blur-sm transition-transform hover:-translate-y-1 group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-600/40 text-purple-300 border border-purple-400/50 flex items-center justify-center text-xl shadow-lg mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
                    <i className="fa-solid fa-server" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/70 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                    {lang === 'id' ? 'Apr 2026 – Sekarang' : 'Apr 2026 – Present'}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">PT RAJAWALI</h3>
                  <p className="text-purple-200 text-xs font-semibold">
                    System Operator Officer • SIM Bank &amp; uCloudlink BMS
                  </p>
                  <p className="text-slate-200 text-xs mt-3 leading-relaxed">
                    {lang === 'id'
                      ? 'Mengoperasikan dan mengontrol infrastruktur 4 slot SIM Bank skala live melalui portal manajemen uCloudlink Cloud SIM BMS. Bertanggung jawab atas pemasangan & rotasi fisik ±700 kartu SIM per slot dengan target pengisian rutin 2–3 slot per hari (±1.400–2.100 kartu/hari), pemantauan status slot/ICCID & sinyal, sinkronisasi inventori spreadsheet, serta troubleshooting kendala harian.'
                      : 'Operate and control a 4-slot live SIM Bank infrastructure via the uCloudlink Cloud SIM BMS portal. Handle physical SIM loading and rotation (~700 SIM cards per slot, replenishing 2–3 slots daily / ~1,400–2,100 cards/day), real-time slot/ICCID & signal monitoring, spreadsheet inventory reconciliation, and daily hardware/network troubleshooting.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-1.5 text-[10px] font-mono text-purple-200">
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-400/30">uCloudlink BMS</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-400/30">4 Slot (~700 SIM/Slot)</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-400/30 text-emerald-300">
                    {lang === 'id' ? '2–3 Slot / Hari' : '2–3 Slots / Day'}
                  </span>
                </div>
              </div>

              <div className="relative bg-white/5 border border-purple-500/30 hover:border-purple-400 p-5 rounded-2xl backdrop-blur-sm transition-transform hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/40 text-indigo-300 border border-indigo-400/50 flex items-center justify-center text-xl shadow-lg mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
                  <i className="fa-solid fa-microchip" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-bold text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-500/40">
                  Nov 2025 – Mar 2026
                </span>
                <h3 className="text-lg font-bold text-white mt-2">CV SINAR MUTIARA BALI</h3>
                <p className="text-purple-300 text-xs font-semibold">Staff Operasional &amp; QC</p>
                <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                  Inspeksi Quality Control (QC) software &amp; hardware rata-rata 30 unit/hari sebelum distribusi, pengelolaan barang masuk/keluar penyuplai hingga transaksi akhir, dan rekonsiliasi stok.
                </p>
              </div>

              <div className="relative bg-white/5 border border-purple-500/30 hover:border-purple-400 p-5 rounded-2xl backdrop-blur-sm transition-transform hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-purple-600/40 text-purple-300 border border-purple-400/50 flex items-center justify-center text-xl shadow-lg mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
                  <i className="fa-solid fa-file-invoice" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-bold text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-500/40">
                  Feb 2025 – Agu 2025
                </span>
                <h3 className="text-lg font-bold text-white mt-2 leading-tight">IPHI (Ikatan Persaudaraan Haji Indonesia)</h3>
                <p className="text-purple-300 text-xs font-semibold">Computer Operator</p>
                <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                  Pendataan digital calon jemaah haji &amp; logistik 2025, penyusunan surat masuk/keluar, verifikasi bukti transaksi keuangan, serta penyusunan laporan administrasi operasional.
                </p>
              </div>

              <div className="relative bg-white/5 border border-purple-500/30 hover:border-purple-400 p-5 rounded-2xl backdrop-blur-sm transition-transform hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/40 text-indigo-300 border border-indigo-400/50 flex items-center justify-center text-xl shadow-lg mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
                  <i className="fa-solid fa-chalkboard-user" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-bold text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-500/40">
                  Feb 2024 – Jun 2024
                </span>
                <h3 className="text-lg font-bold text-white mt-2">KEMDIKBUDRISTEK</h3>
                <p className="text-purple-300 text-xs font-semibold">Kampus Mengajar 7 - SMPN 20</p>
                <p className="text-slate-300 text-xs mt-3 leading-relaxed">
                  Pendampingan digitalisasi administrasi pembelajaran, penguatan literasi/numerasi dan Asesmen Kompetensi Minimum (AKM Kelas) bagi siswa SMP Negeri 20 Mataram (922 jam).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 3 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-experience-to-projects.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           SELECTED WORKS SECTION (Filterable + Creative Craft Showcase)
        ═════════════════════════════════════════════════════════════ */}
        <section className="py-16 relative outline-none" id="projects" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="text-amber-500 text-3xl font-handwritten" aria-hidden="true">⭐</span>
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900">
                    {copy.projectsTitle}
                  </h2>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-xl">{copy.projectsSub}</p>
              </div>
              <a
                className="inline-flex items-center gap-2 text-xs font-bold text-purple-800 bg-purple-100 hover:bg-purple-200 px-4 py-2 rounded-full border border-purple-300 transition shrink-0"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View All Repositories</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filter proyek berdasarkan kategori">
              {copy.filterTabs.map((tab) => {
                const active = projectFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProjectFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                      active
                        ? 'bg-purple-800 text-white border-purple-800 shadow-sm'
                        : 'bg-white text-slate-700 border-purple-200 hover:bg-purple-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="group relative bg-white rounded-3xl p-5 shadow-paper border border-purple-200 transition-all hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between"
                >
                  <div className={`${project.tape} absolute ${project.tapePosition} z-10`} />

                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Buka pratinjau UI dan detail proyek ${project.title}`}
                      className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 border border-stone-200 group-hover:border-purple-400 transition-all bg-slate-950 cursor-pointer block text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.previewImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-65 group-hover:opacity-40 transition-opacity" />

                      <span className="absolute top-3 left-3 bg-purple-700/90 text-white font-mono text-xs font-bold px-2 py-0.5 rounded-lg shadow-sm backdrop-blur-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={`absolute top-3 right-3 text-[10px] font-bold font-mono px-2 py-0.5 rounded-full shadow-sm ${project.badgeColor}`}>
                        {project.badge}
                      </span>

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="font-mono text-[11px] opacity-90 drop-shadow flex items-center gap-1">
                          <i className="fa-solid fa-layer-group text-purple-300" aria-hidden="true" />{' '}
                          {project.screenshots?.length || 1} Layar
                        </span>
                        <span className="bg-white/25 hover:bg-white/35 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-bold transition flex items-center gap-1">
                          <i className="fa-solid fa-expand" aria-hidden="true" /> Preview UI
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-purple-100 text-purple-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                      {project.verifiedBadge && (
                        <span className="text-[10px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full truncate">
                          {project.verifiedBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-purple-800 transition">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left cursor-pointer hover:underline"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-slate-600 text-xs mt-2 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-500 truncate">
                      {project.tech.slice(0, 3).join(' • ')}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka repositori GitHub ${project.title}`}
                        className="text-xs font-bold text-slate-700 hover:text-slate-950 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                      >
                        <i className="fa-brands fa-github" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 cursor-pointer"
                      >
                        <span>Lihat UI &amp; PRD</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Creative Craft: Photoshop & Video Editing Spotlight */}
            <div className="mt-14 bg-white rounded-3xl p-6 sm:p-8 border-2 border-purple-200 shadow-paper relative">
              <div className="washi-tape-purple absolute -top-3 right-10 w-28 h-5 -rotate-2" />
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="font-handwritten text-purple-700 text-2xl font-bold">
                    Multimedia &amp; Visual Production
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                    {copy.creativeHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    {copy.creativeSub}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-sm transition"
                  >
                    <i className="fa-brands fa-tiktok" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Lihat Karya Video (@ur_bigboz)' : 'Watch Video Edits (@ur_bigboz)'}</span>
                  </a>
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent('Halo Elga, saya ingin mendiskusikan pembuatan video animasi / editing atau desain Photoshop.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-sm transition"
                  >
                    <i className="fa-solid fa-film" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Jasa Animasi & Editing' : 'Book Animation / Editing'}</span>
                  </a>
                </div>
              </div>

              {/* Featured Live TikTok Creator Channel Showcase (@ur_bigboz) */}
              <div className="mb-6 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white border border-purple-400/30 shadow-lg overflow-clip grid grid-cols-1 lg:grid-cols-12 items-center">
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kunjungi kanal TikTok hasil editing video @ur_bigboz"
                  className="lg:col-span-7 block relative group overflow-clip bg-black aspect-[1024/522]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tiktok-ur-bigboz-showcase.webp"
                    alt="Tampilan kanal TikTok @ur_bigboz berisi karya video editing dan animasi 3D sejarah budaya Indonesia"
                    width={1024}
                    height={522}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5 shadow-md">
                    <i className="fa-brands fa-tiktok text-rose-400" aria-hidden="true" />
                    <span>@ur_bigboz ↗</span>
                  </span>
                </a>

                <div className="lg:col-span-5 min-w-0 p-5 sm:p-6 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider uppercase text-rose-300 bg-rose-950/60 border border-rose-400/30 px-2.5 py-1 rounded-full">
                    <i className="fa-brands fa-tiktok" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Portofolio Video Editing Live' : 'Live Video Editing Showcase'}</span>
                  </div>

                  <div>
                    <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      TikTok @ur_bigboz
                    </h4>
                    <p className="text-xs text-purple-200 font-semibold mt-0.5">
                      {lang === 'id'
                        ? 'Sejarah & Budaya Indonesia • Animasi 3D Nusantara'
                        : 'Indonesian History & Culture • 3D Animation Reels'}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'id'
                      ? 'Seluruh hasil editing video, cerita animasi 3D sejarah daerah (Lombok & Sumbawa), visual storytelling, dan motion graphics dipublikasikan rutin melalui kanal TikTok @ur_bigboz.'
                      : 'Published video edits, 3D animated regional folklore/history reels (Lombok & Sumbawa), visual storytelling, and motion graphics live on @ur_bigboz.'}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-1">
                      <span className="font-display font-black text-base sm:text-lg text-white block leading-none">12.2K</span>
                      <span className="text-[10px] text-slate-300">{lang === 'id' ? 'Pengikut' : 'Followers'}</span>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-1">
                      <span className="font-display font-black text-base sm:text-lg text-rose-300 block leading-none">115.7K</span>
                      <span className="text-[10px] text-slate-300">{lang === 'id' ? 'Suka' : 'Likes'}</span>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-1">
                      <span className="font-display font-black text-base sm:text-lg text-amber-300 block leading-none">27.9K</span>
                      <span className="text-[10px] text-slate-300">Peak Views</span>
                    </div>
                  </div>

                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-purple-50 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl shadow transition"
                  >
                    <i className="fa-brands fa-tiktok" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Buka & Tonton Semua Video di TikTok ↗' : 'Watch All Edits on TikTok ↗'}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CREATIVE_CRAFT_ITEMS.map((item) => {
                  const linked = PROJECTS_DATA.find((p) => p.id === item.relatedProjectId)
                  return (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-b ${item.iconBg} border flex items-center justify-center shadow-icon3d shrink-0`}>
                            {item.iconText ? (
                              <span className="font-sans font-black text-sm">{item.iconText}</span>
                            ) : (
                              <i className={`${item.iconClass} text-base`} aria-hidden="true" />
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeClass}`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] font-bold text-purple-800">{item.tool}</p>
                        <h4 className="font-bold text-slate-900 text-sm mt-0.5">{item.title}</h4>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {lang === 'id' ? item.descId : item.descEn}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {item.proofTags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold bg-white text-slate-700 border border-stone-200 px-2 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-200 space-y-2">
                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-rose-700 hover:text-rose-900 flex items-center justify-between"
                          >
                            <span>{lang === 'id' ? item.externalLabelId : item.externalLabelEn}</span>
                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
                          </a>
                        )}
                        {linked && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(linked)}
                            className="w-full text-left text-xs font-bold text-purple-800 hover:text-purple-950 flex items-center justify-between cursor-pointer"
                          >
                            <span>Lihat Implementasi: {linked.title.split('—')[0]}</span>
                            <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 4 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-projects-to-research.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           RESEARCH & PUBLICATIONS SECTION
        ═════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-[#FAF7F2] grid-notebook relative outline-none" id="research" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-800 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                {copy.researchBadge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 mt-2">
                {copy.researchTitle}
              </h2>
              <p className="text-slate-600 text-sm mt-1">{copy.researchSub}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Research Card 1 */}
              <div className="relative bg-white rounded-3xl p-6 shadow-paper border border-purple-200 transition-transform hover:-translate-y-1.5 flex flex-col justify-between">
                <div className="washi-tape-tan absolute -top-3 left-8 w-24 h-5 -rotate-3" />
                <div>
                  <div className="flex items-center justify-between text-xs mb-3 text-purple-700 font-bold font-mono">
                    <span>Deep Learning / CNN</span>
                    <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">Akurasi 94.6%</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    Klasifikasi &amp; Pengenalan Aksara Sasak Berbasis CNN
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    Riset pengembangan Convolutional Neural Network (CNN) dengan dataset citra aksara Sasak tulisan tangan. Meliputi augmentasi data, Otsu grayscale thresholding, reduksi noise citra, serta uji performa Confusion Matrix, Precision, Recall, dan F1-Score.
                  </p>
                  <div className="mt-4 p-3 bg-purple-50 rounded-xl border border-purple-200/80 text-xs space-y-1 text-slate-700">
                    <div><strong>Metodologi:</strong> Custom CNN, VGG16 &amp; VGG19 Transfer Learning</div>
                    <div><strong>Optimalisasi:</strong> Adam Optimizer, Dropout 0.5 Regularization</div>
                    <div><strong>Evaluasi:</strong> 94.6% Classification Accuracy (18 Kelas)</div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Python • TensorFlow • OpenCV</span>
                  <button
                    type="button"
                    onClick={() => {
                      const sasak = PROJECTS_DATA.find((p) => p.id === 'sasak-classifier')
                      if (sasak) setSelectedProject(sasak)
                    }}
                    className="text-purple-700 font-bold hover:underline cursor-pointer"
                  >
                    <i className="fa-solid fa-microchip mr-1" aria-hidden="true" />Lihat Arsitektur →
                  </button>
                </div>
              </div>

              {/* Research Card 2 */}
              <div className="relative bg-white rounded-3xl p-6 shadow-paper border border-purple-200 transition-transform hover:-translate-y-1.5 flex flex-col justify-between">
                <div className="washi-tape-purple absolute -top-3 left-10 w-24 h-5 rotate-2" />
                <div>
                  <div className="flex items-center justify-between text-xs mb-3 text-emerald-700 font-bold font-mono">
                    <span>Publikasi Ilmiah Terindeks</span>
                    <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">SINTA 4 Terakreditasi</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    Publikasi Jurnal Nasional Terakreditasi SINTA 4
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    Penulis utama artikel jurnal ilmiah bidang informatika dan visi komputer. Mengangkat digitalisasi dan pengenalan karakter aksara Sasak berbasis CNN yang telah lolos proses peer-review dewan editor jurnal nasional terakreditasi SINTA 4.
                  </p>
                  <div className="mt-4 p-3 bg-emerald-50/80 rounded-xl border border-emerald-200/80 text-xs space-y-1 text-slate-700">
                    <div><strong>Status Indeks:</strong> SINTA Peringkat 4 (Kemendikbudristek)</div>
                    <div><strong>Peran Penulis:</strong> Penulis Utama (First Author)</div>
                    <div><strong>Akses:</strong> Open Access Peer-Reviewed Journal</div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCitation(
                        'sinta4',
                        'Alfareza, E. (2024). Klasifikasi dan Pengenalan Citra Aksara Tradisional Sasak Berbasis Convolutional Neural Network (CNN). Jurnal Nasional Terakreditasi SINTA 4.'
                      )
                    }
                    className="font-semibold text-slate-700 hover:text-purple-800 cursor-pointer"
                  >
                    <i className={copiedCitation === 'sinta4' ? 'fa-solid fa-check text-emerald-600 mr-1' : 'fa-regular fa-copy mr-1'} aria-hidden="true" />
                    {copiedCitation === 'sinta4' ? 'Sitasi Tersalin' : 'Salin Sitasi'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openDocumentRequest(['riset-paper'], 'Full Paper Jurnal SINTA 4 CNN Aksara Sasak')}
                    className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <i className="fa-solid fa-lock text-[10px]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Ajukan Salinan Paper' : 'Request Paper Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Research Card 3 */}
              <div className="relative bg-white rounded-3xl p-6 shadow-paper border border-purple-200 transition-transform hover:-translate-y-1.5 flex flex-col justify-between">
                <div className="washi-tape-tan absolute -top-3 right-8 w-24 h-5 rotate-3" />
                <div>
                  <div className="flex items-center justify-between text-xs mb-3 text-amber-800 font-bold font-mono">
                    <span>Karya Buku / ISBN</span>
                    <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">Published Book</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    Buku: &quot;Blueprint for Sasak Script Digitization&quot;
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    Penulisan buku referensi akademis mengenai arsitektur digitalisasi aksara lokal Sasak. Menjabarkan pipeline data acquisition, standarisasi representasi digital glif aksara, hingga integrasi kecerdasan buatan dalam aplikasi preservasi budaya.
                  </p>
                  <div className="mt-4 p-3 bg-amber-50/80 rounded-xl border border-amber-200/80 text-xs space-y-1 text-slate-700">
                    <div><strong>Tipe Karya:</strong> Buku Referensi Ilmiah Ber-ISBN</div>
                    <div><strong>Kontribusi:</strong> Konsep Teknis &amp; Implementasi AI</div>
                    <div><strong>Penerbit:</strong> Universitas Bumigora Press</div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCitation(
                        'book',
                        'Alfareza, E. (2024). Blueprint for Sasak Script Digitization. Mataram: Universitas Bumigora Press.'
                      )
                    }
                    className="font-semibold text-slate-700 hover:text-purple-800 cursor-pointer"
                  >
                    <i className={copiedCitation === 'book' ? 'fa-solid fa-check text-emerald-600 mr-1' : 'fa-regular fa-copy mr-1'} aria-hidden="true" />
                    {copiedCitation === 'book' ? 'Sitasi Tersalin' : 'Salin Sitasi'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openDocumentRequest(['riset-paper'], 'Buku Blueprint for Sasak Script Digitization')}
                    className="text-amber-800 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <i className="fa-solid fa-lock text-[10px]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Minta Info Karya →' : 'Request Copy →'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 5 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-research-to-gallery.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           ACTIVITY PHOTO GALLERY SECTION
        ═════════════════════════════════════════════════════════════ */}
        <section className="py-16 relative outline-none" id="gallery" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-block relative">
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 flex items-center justify-center gap-2">
                  <span className="font-handwritten text-purple-700 text-4xl">Activity</span> Gallery
                  <span className="text-amber-500 text-2xl" aria-hidden="true">📸</span>
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full mx-auto mt-1" />
              </div>
              <p className="text-slate-600 text-xs sm:text-sm mt-2">{copy.gallerySub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allPhotos.map((photo, pIdx) => (
                <button
                  type="button"
                  key={photo.id}
                  onClick={() => setActivePhotoIdx(pIdx)}
                  aria-label={`Perbesar foto ${photo.title}`}
                  className={`relative bg-white p-3.5 pb-5 rounded-md shadow-polaroid border border-stone-200 ${photo.rotation} hover:rotate-0 transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:shadow-xl text-left ${
                    photo.wideDesktop ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className={`${photo.tape} absolute ${photo.tapePosition} z-20`} />

                  <div className={photo.frameAspect && !photo.wideDesktop ? 'w-full sm:flex-1 flex items-center justify-center sm:py-2' : 'w-full'}>
                    <div
                      className={`relative w-full ${
                        photo.frameAspect || 'aspect-[3/4]'
                      } rounded-sm overflow-clip bg-stone-900 border border-slate-200 shadow-sm`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.url}
                        alt={photo.title}
                        width={photo.width || 720}
                        height={photo.height || 1280}
                        loading="lazy"
                        style={{ objectPosition: photo.objectPosition || '50% 35%' }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className={`absolute bottom-1 right-1.5 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm ${photo.tagColor}`}>
                        {photo.tag}
                      </span>
                      <span className="absolute top-1 left-1.5 bg-black/60 text-white font-mono text-[8px] px-1 py-0.5 rounded">
                        #{String(pIdx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 w-full bg-[#fef08a] p-2.5 rounded-sm border border-yellow-300 -rotate-[0.5deg]">
                    <p className="font-handwritten text-slate-800 text-sm font-bold text-center leading-tight">
                      {photo.title}
                    </p>
                    <p className="text-[10px] text-purple-900 text-center font-sans font-semibold mt-0.5">
                      {photo.category}
                    </p>
                  </div>

                  <div className="mt-2 w-full text-center">
                    <span className="text-[10px] text-purple-700 font-bold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center gap-1">
                      <i className="fa-solid fa-magnifying-glass-plus text-xs" aria-hidden="true" /> Klik untuk perbesar
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 6 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-gallery-to-books.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           FAVORITE BOOKS SECTION
        ═════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-[#FAF7F2] grid-notebook relative outline-none" id="books" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-block relative">
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 flex items-center justify-center gap-2">
                  <span className="font-handwritten text-purple-700 text-4xl">Favorite Books</span> &amp; Mindset
                  <span className="text-amber-500 text-2xl" aria-hidden="true">📚</span>
                </h2>
                <div className="w-28 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full mx-auto mt-1" />
              </div>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">{copy.booksSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FAVORITE_BOOKS.map((book, idx) => (
                <div
                  key={book.id}
                  className={`relative bg-white p-5 rounded-2xl shadow-polaroid border border-stone-200 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                    idx === 1 ? 'rotate-1 hover:rotate-0' : '-rotate-1 hover:rotate-0'
                  }`}
                >
                  <div className={`${idx % 2 === 0 ? 'washi-tape-tan' : 'washi-tape-purple'} absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-5 ${idx % 2 === 0 ? 'rotate-1' : '-rotate-2'} z-20`} />

                  <div>
                    <div className="relative w-full aspect-[3/4] max-h-64 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center p-3 border border-stone-200 shadow-inner group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={book.cover}
                        alt={book.title}
                        loading="lazy"
                        className="max-h-full object-contain drop-shadow-[0_12px_15px_rgba(0,0,0,0.25)] rounded-md transform group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className={`absolute top-2 left-2 text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border shadow-sm ${book.badgeClass}`}>
                        {book.pillar}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display font-extrabold text-slate-900 text-lg leading-snug">{book.title}</h3>
                      <p className="text-xs text-purple-900 font-semibold mt-0.5">
                        {book.author} <span className="text-slate-400 font-normal">{book.coAuthor}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 italic mt-0.5">{book.subtitle}</p>
                    </div>

                    <div className="mt-3.5 bg-[#fef08a] p-3 rounded-lg border border-yellow-300 shadow-sm -rotate-[0.5deg]">
                      <p className="font-handwritten text-slate-800 text-xs sm:text-sm font-semibold leading-relaxed">
                        &ldquo;{book.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-3 bg-purple-50/70 p-3 rounded-xl border border-purple-200/60 text-xs text-slate-700">
                      <span className="font-bold text-purple-900 block text-[11px] mb-1">
                        ⚡ Relevansi Rekayasa Sistem:
                      </span>
                      <p className="text-[11px] leading-relaxed text-slate-600">{book.personalImpact}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className="w-full py-2.5 px-3 rounded-xl bg-purple-900 hover:bg-purple-800 text-white font-sans text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-95 cursor-pointer"
                    >
                      <i className="fa-solid fa-book-open text-xs" aria-hidden="true" />
                      <span>Buka Catatan Pembelajaran</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 7 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-books-to-certifications.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           CERTIFICATIONS SECTION (Visual Certificate Gallery + IDs)
        ═════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-[#EFECE4] outline-none" id="certifications" tabIndex={-1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="font-handwritten text-purple-700 text-2xl font-bold">Verified Credentials</span>
                <h2 className="text-3xl font-display font-extrabold text-slate-900">{copy.certHeading}</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg">{copy.certSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATES_DATA.map((cert, idx) => (
                <button
                  type="button"
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Lihat gambar sertifikat ${cert.title} dari ${cert.providerName}`}
                  className="group relative bg-white p-4 sm:p-5 rounded-2xl shadow-paper border border-purple-100 hover:border-purple-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer text-left"
                >
                  <div
                    className={`${idx % 2 === 0 ? 'washi-tape-tan' : 'washi-tape-purple'} absolute -top-2.5 left-8 w-20 h-4 ${
                      idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                    } z-10 opacity-85`}
                  />

                  <div className="min-w-0">
                    {cert.previewImage && (
                      <div className="relative w-full aspect-[4/3] rounded-xl overflow-clip bg-gradient-to-br from-stone-100 via-white to-purple-50/40 border border-stone-200 group-hover:border-purple-300 p-2 mb-3.5 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={cert.previewImage}
                          alt={`Sertifikat ${cert.title} dari ${cert.providerName}`}
                          width={cert.imageWidth || 1200}
                          height={cert.imageHeight || 849}
                          loading="lazy"
                          className="w-full h-full object-contain drop-shadow-sm group-hover:scale-[1.03] transition-transform duration-300"
                        />

                        {cert.isNew && (
                          <span className="absolute top-2 left-2 bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm border border-amber-300">
                            {lang === 'id' ? 'BARU • DES 2026' : 'NEW • DEC 2026'}
                          </span>
                        )}

                        {cert.pages?.length > 1 && (
                          <span className="absolute top-2 right-2 bg-slate-900/75 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm">
                            {cert.pages.length} {lang === 'id' ? 'Hal.' : 'Pages'}
                          </span>
                        )}

                        <span className="absolute bottom-2 right-2 bg-purple-900/85 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center gap-1 shadow-sm">
                          <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true" />
                          <span>{lang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-xl ${cert.iconBg} flex items-center justify-center text-lg shrink-0 group-hover:scale-105 transition-transform shadow-sm`}>
                        <i className={cert.icon} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 text-sm leading-tight group-hover:text-purple-800 transition-colors flex items-center gap-1.5 min-w-0">
                          <span className="truncate">{cert.title}</span>
                        </h3>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{cert.issuer}</p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 text-[10px] font-mono text-slate-500 truncate">
                      ID: <span className="text-slate-700 font-semibold">{cert.credentialId}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {cert.duration} • {cert.issuedDate}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className={`${cert.categoryColor} font-semibold truncate mr-2`}>
                      {cert.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 shrink-0 group-hover:bg-emerald-100 transition-colors">
                      <i className={cert.url ? 'fa-solid fa-circle-check text-emerald-600' : 'fa-solid fa-eye text-purple-700'} aria-hidden="true" />
                      <span>{cert.url ? (lang === 'id' ? 'Verifikasi' : 'Verify') : (lang === 'id' ? 'Lihat Gambar' : 'View Image')}</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-purple-200 shadow-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-3 text-left">
                  <div className="w-11 h-11 rounded-xl bg-purple-800 text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                    <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {lang === 'id'
                        ? 'Pratinjau Sertifikat Publik vs. Berkas Resmi Utuh (Via Persetujuan)'
                        : 'Public Certificate Previews vs. Approval-Gated Original PDFs'}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-2xl">
                      {lang === 'id'
                        ? 'Gambar sertifikat resmi kini ditampilkan langsung (dengan penyamaran alamat rumah pada berkas BPVP). Hanya CV resmi yang bebas diunduh; Ijazah S.Kom., Petikan Nilai (IPK 3.76), Surat Pengalaman Kerja, serta file PDF sertifikat asli bertanda tangan elektronik lengkap tersedia atas persetujuan Elga.'
                        : 'Verified certificate previews are displayed directly above (with residential street addresses masked on BPVP previews). Only the CV is publicly downloadable; Diploma, Academic Transcript (GPA 3.76), Work Letters, and full original PDFs are shared upon Elga’s approval.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={CV_PDF_URL}
                    download="CV-Elga-Alfareza-SKom.pdf"
                    className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-900 border border-purple-300 font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-sm"
                  >
                    <i className="fa-solid fa-file-arrow-down text-purple-700" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Unduh CV (Bebas)' : 'Download CV (Public)'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openDocumentRequest(['ijazah', 'petikan-nilai'])}
                    className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm hover:scale-[1.02] cursor-pointer"
                  >
                    <i className="fa-solid fa-lock text-amber-300" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Minta Akses Ijazah & Petikan Nilai' : 'Request Diploma & Transcript'}</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 font-semibold">
                  <i className="fa-solid fa-lock-open text-emerald-700" aria-hidden="true" />
                  CV Resmi • Publik
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-950 border border-amber-200 font-semibold">
                  <i className="fa-solid fa-lock text-amber-800" aria-hidden="true" />
                  Ijazah S.Kom. • Persetujuan Elga
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-950 border border-amber-200 font-semibold">
                  <i className="fa-solid fa-lock text-amber-800" aria-hidden="true" />
                  Petikan Nilai (IPK 3.76) • Persetujuan Elga
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-950 border border-amber-200 font-semibold">
                  <i className="fa-solid fa-lock text-amber-800" aria-hidden="true" />
                  Surat Kerja &amp; Lampiran PDF • Persetujuan Elga
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Paper Transition 8 */}
        <div className="relative w-full z-20 -my-1 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/torn-certifications-to-contact.webp"
            alt=""
            width={1600}
            height={208}
            loading="lazy"
            className="w-full h-auto object-cover object-center"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════
           CONTACT & CV SECTION
        ═════════════════════════════════════════════════════════════ */}
        <ContactFormSection lang={lang} copy={copy} onRequestDocuments={openDocumentRequest} />
      </main>

      {/* ═════════════════════════════════════════════════════════════
         FOOTER
      ═════════════════════════════════════════════════════════════ */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-purple-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="bg-purple-700 text-white font-display text-lg px-3 py-1 rounded-lg">
                elga&apos;s PORTFOLIO
              </div>
              <span className="text-xs text-slate-400">
                © 2026 Elga Alfareza, S.Kom. • Univ. Bumigora • Denpasar, Bali (Asal: Sumbawa Besar, NTB)
              </span>
            </div>

            <div className="font-handwritten text-purple-300 text-xl font-bold tracking-wide">
              ✨ Dream it • Code it • Innovate it ✨
            </div>

            <a
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-purple-700 text-purple-300 hover:text-white flex items-center justify-center transition border border-slate-700"
              href="#hero"
              aria-label="Kembali ke atas"
            >
              <i className="fa-solid fa-arrow-up text-xs" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Native <dialog> Modals */}
      <StudioModal
        open={showStudioModal}
        onClose={() => setShowStudioModal(false)}
        onRequestDocuments={openDocumentRequest}
      />
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      <GalleryLightboxModal
        photos={allPhotos}
        activeIdx={activePhotoIdx}
        setActiveIdx={setActivePhotoIdx}
        onClose={() => setActivePhotoIdx(null)}
      />
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
        onRequestDocuments={openDocumentRequest}
      />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <DocumentAccessModal
        isOpen={docRequestState.open}
        initialDocIds={docRequestState.docIds}
        contextNote={docRequestState.note}
        lang={lang}
        onClose={() => setDocRequestState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  )
}
