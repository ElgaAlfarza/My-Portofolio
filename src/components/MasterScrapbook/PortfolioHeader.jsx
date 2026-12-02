'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { WHATSAPP_URL, CV_PDF_URL } from '@/data/portfolioData'

export default function PortfolioHeader({ lang, setLang, navItems, copy }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const progressRef = useRef(null)
  const drawerRef = useRef(null)
  const scrollerRef = useRef(null)
  const sheetRef = useRef(null)

  // Scroll progress bar fallback for browsers without `animation-timeline: scroll()`
  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (CSS.supports('animation-timeline', 'scroll()')) return undefined

    const updateProgress = () => {
      const bar = progressRef.current
      if (!bar) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  // Scrollspy (scroll-target-group aria-current sync + IntersectionObserver fallback)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const supportsTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto')

    if (supportsTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector('nav.scrollspy-nav a:target-current')
        if (!currentLink) return
        const href = currentLink.getAttribute('href')
        if (href?.startsWith('#')) {
          setActiveId(href.slice(1))
        }
      }
      syncAriaCurrent()
      document.addEventListener('scrollend', syncAriaCurrent)
      return () => document.removeEventListener('scrollend', syncAriaCurrent)
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [navItems])

  // Navigation drawer IntersectionObserver & fallback scroll handling
  useEffect(() => {
    const drawer = drawerRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current
    if (!drawer || !scroller || !sheet) return undefined

    const visibleThreshold = Math.max(0.01, 1 / (window.innerWidth || 375))
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry) return
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close()
          setDrawerOpen(false)
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true)
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.99] }
    )
    observer.observe(sheet)

    let cleanupScroll = null
    if (typeof CSS !== 'undefined' && !CSS.supports('animation-timeline: scroll()')) {
      const onScroll = () => {
        const width = sheet.offsetWidth || 1
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width))
        drawer.style.setProperty('--drawer-backdrop', String(ratio))
      }
      scroller.addEventListener('scroll', onScroll, { passive: true })
      cleanupScroll = () => scroller.removeEventListener('scroll', onScroll)
    }

    const onCancel = (e) => {
      if (e.cancelable) {
        e.preventDefault()
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
      }
    }
    drawer.addEventListener('cancel', onCancel)

    return () => {
      observer.disconnect()
      if (cleanupScroll) cleanupScroll()
      drawer.removeEventListener('cancel', onCancel)
    }
  }, [])

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current
    const scroller = scrollerRef.current
    if (!drawer || !scroller) return

    if (!drawer.open) {
      drawer.showModal()
    }
    setDrawerOpen(true)

    if (typeof CSS !== 'undefined' && !CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' })
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      )
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' })
  }, [])

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current
    const drawer = drawerRef.current
    if (!scroller || !drawer) return
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
  }, [])

  const handleDrawerLinkClick = useCallback(
    (id) => {
      closeDrawer()
      setActiveId(id)
      const target = document.getElementById(id)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' })
          target.focus({ preventScroll: true })
        }, 120)
      }
    },
    [closeDrawer]
  )

  return (
    <>
      <div id="scroll-progress" ref={progressRef} aria-hidden="true" />

      <header className="sticky top-0 z-50 transition-all duration-300 backdrop-blur-md bg-[#FBF7EE]/92 border-b border-purple-200/80 shadow-sm">
        <a href="#main-content" className="skip-link visually-hidden">
          {copy.skipLink}
        </a>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 lg:gap-3">
          {/* Mobile Hamburger Trigger + Brand Sticker */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={lang === 'id' ? 'Buka menu navigasi' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-purple-200 text-purple-900 hover:bg-purple-50 shadow-sm transition cursor-pointer"
            >
              <i className="fa-solid fa-bars text-base" aria-hidden="true" />
            </button>

            <a className="flex items-center gap-2 group cursor-pointer shrink-0 whitespace-nowrap" href="#hero">
              <div className="relative inline-block -rotate-2 transition-transform group-hover:rotate-0">
                <div className="washi-tape-purple absolute -top-2 left-3 w-10 h-3 rounded-sm rotate-6 z-10 opacity-75" />
                <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white font-display text-base sm:text-lg px-2.5 sm:px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1 border border-purple-400">
                  <span className="font-handwritten text-purple-200 text-lg sm:text-xl -rotate-6 mr-0.5">
                    elga&apos;s
                  </span>
                  <span className="tracking-wider uppercase font-extrabold text-xs sm:text-sm">
                    PORTFOLIO
                  </span>
                  <i className="fa-solid fa-crown text-yellow-300 text-xs ml-0.5" aria-hidden="true" />
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Scrollspy Navigation */}
          <nav
            aria-label={lang === 'id' ? 'Utama' : 'Primary'}
            className="scrollspy-nav hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/85 px-2.5 py-1.5 rounded-full border border-purple-200 shadow-sm text-[11px] xl:text-xs font-semibold text-slate-700"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setActiveId(item.id)}
                  className={`px-2 xl:px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                    isActive
                      ? 'target-current bg-purple-800 text-white shadow-sm'
                      : 'hover:text-purple-800 hover:bg-purple-50'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Language Toggle + CV / WhatsApp CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="group"
              aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Language selector'}
              className="inline-flex items-center bg-white rounded-full border border-purple-200 p-0.5 shadow-sm text-[11px] font-bold shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                className={`px-2 sm:px-2.5 py-1 rounded-full whitespace-nowrap transition cursor-pointer ${
                  lang === 'id'
                    ? 'bg-purple-800 text-white'
                    : 'text-slate-600 hover:text-purple-900'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1 rounded-full whitespace-nowrap transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-purple-800 text-white'
                    : 'text-slate-600 hover:text-purple-900'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={CV_PDF_URL}
              download="CV-Elga-Alfareza-SKom.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-white hover:bg-purple-50 text-purple-900 px-3 py-2 rounded-full font-bold text-xs border border-purple-300 shadow-sm transition"
              title="Download ATS CV (PDF)"
            >
              <i className="fa-solid fa-file-arrow-down text-purple-700" aria-hidden="true" />
              <span>CV PDF</span>
            </a>

            <a
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-[#128C7E] hover:bg-[#075E54] text-white px-3.5 py-2 rounded-full font-bold text-xs shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              href={WHATSAPP_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog> + CSS Scroll Snap) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label={lang === 'id' ? 'Menu navigasi seluler' : 'Mobile navigation menu'}
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer()
          }
        }}
      >
        <div ref={scrollerRef} className="mobile-drawer-scroller">
          <nav ref={sheetRef} className="mobile-drawer-sheet p-5">
            <div className="flex items-center justify-between pb-4 border-b border-purple-200">
              <div className="bg-purple-900 text-white font-display px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1.5">
                <span className="font-handwritten text-purple-200 text-lg">elga&apos;s</span>
                <span>MENU</span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label={lang === 'id' ? 'Tutup menu' : 'Close menu'}
                className="w-10 h-10 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-900 flex items-center justify-center font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <ul className="py-4 space-y-1.5 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        handleDrawerLinkClick(item.id)
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition ${
                        isActive
                          ? 'bg-purple-800 text-white shadow-sm'
                          : 'text-slate-800 hover:bg-purple-100/70'
                      }`}
                    >
                      <span>{item.label}</span>
                      <i className="fa-solid fa-chevron-right text-xs opacity-60" aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="pt-4 border-t border-purple-200 space-y-2.5">
              <a
                href={CV_PDF_URL}
                download="CV-Elga-Alfareza-SKom.pdf"
                className="w-full inline-flex items-center justify-center gap-2 bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-sm transition"
              >
                <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                <span>{copy.cvCta}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-xs py-3 px-4 rounded-xl shadow-sm transition"
              >
                <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
                <span>WhatsApp (+62 852-3820-8849)</span>
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  )
}
