'use client'

import { useEffect, useRef, useState } from 'react'
import { closeTopLayer } from '@/utils/topLayer'
import { attachDeferredFormValidation } from '@/utils/deferredFormValidation'
import { buildEmailLinks, CONTACT_DESTINATION_EMAIL } from '@/utils/emailCompose'
import EmailFallbackAlert from './EmailFallbackAlert'
import { WHATSAPP_URL, CV_PDF_URL, LOCKED_DOCUMENTS } from '@/data/portfolioData'

/**
 * Shared native <dialog> wrapper following modern web guidelines:
 * - Opens via showModal() (top-layer, inert background, Esc handling, focus return).
 * - closedby="any" + pointerdown/pointerup bounding-box fallback for Safari.
 */
function NativeDialog({ isOpen, onRequestClose, labelledBy, maxWidthClass = 'max-w-3xl', children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      closeTopLayer(dialog)
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const handleClose = () => {
      dialog.returnValue = ''
      onRequestClose()
    }

    dialog.addEventListener('close', handleClose)

    // Light-dismiss fallback for browsers without <dialog closedby> support
    let cleanupLightDismiss = null
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect()
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
      }
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e)
      }
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          closeTopLayer(dialog)
        }
        pressedOutside = false
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      if (cleanupLightDismiss) cleanupLightDismiss()
    }
  }, [onRequestClose])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={labelledBy}
      className={`scrapbook-dialog w-full ${maxWidthClass}`}
    >
      {children}
    </dialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   1. Studio Graduation Modal
───────────────────────────────────────────────────────────── */
export function StudioModal({ open, onClose, onRequestDocuments }) {
  return (
    <NativeDialog isOpen={open} onRequestClose={onClose} labelledBy="studio-modal-title" maxWidthClass="max-w-2xl">
      <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-2xl p-5 sm:p-7 shadow-2xl border-2 border-stone-300 max-h-[90dvh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer z-10"
          aria-label="Tutup modal profil"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="relative rounded-xl overflow-hidden border-2 border-stone-300 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/elga-graduation-studio.webp"
              alt="Elga Alfareza, S.Kom. - Wisudawan Universitas Bumigora"
              width={962}
              height={1024}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="inline-block px-3 py-1 rounded-full bg-[#E2DAF5] text-[#341B66] font-mono text-xs font-bold w-fit mb-2">
              🎓 Cum Laude (IPK 3.76)
            </div>
            <h1 id="studio-modal-title" className="font-sans text-xl font-black text-stone-900">
              Elga Alfareza, S.Kom.
            </h1>
            <p className="font-mono text-xs text-[#583FA2] font-bold mt-0.5">
              FULL STACK DEVELOPER • MULTIMEDIA &amp; AI SPECIALIST
            </p>

            <div className="flex flex-col gap-2 mt-4 font-sans text-xs text-stone-700">
              <div className="p-2.5 rounded-lg bg-white border border-stone-200">
                <p className="font-bold text-stone-900">Pendidikan Resmi:</p>
                <p>S1 Ilmu Komputer — Universitas Bumigora (2024)</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-stone-200">
                <p className="font-bold text-stone-900">Publikasi Ilmiah:</p>
                <p>Jurnal SINTA 4: Convolutional Neural Network Aksara Sasak (94.6%)</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-stone-200">
                <p className="font-bold text-stone-900">Pengalaman Kunci:</p>
                <p>PT Rajawali (SIM Bank &amp; uCloudlink BMS), CV Sinar Mutiara Bali (QC), IPHI, Kampus Mengajar 7</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-5">
              <a
                href={CV_PDF_URL}
                download="CV-Elga-Alfareza-SKom.pdf"
                className="flex-1 py-2.5 px-3 rounded-lg bg-[#5B2C91] hover:bg-[#4C2882] text-white font-sans text-xs font-bold text-center transition-colors shadow-sm"
              >
                Unduh CV (PDF)
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onRequestDocuments?.(['ijazah', 'petikan-nilai'])
                }}
                className="flex-1 py-2.5 px-3 rounded-lg bg-white hover:bg-purple-50 text-purple-900 border border-purple-300 font-sans text-xs font-bold text-center transition-colors shadow-sm cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <i className="fa-solid fa-lock text-purple-700 text-[11px]" aria-hidden="true" />
                <span>Ijazah &amp; Nilai (Izin)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </NativeDialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   2. Favorite Book Notes Modal
───────────────────────────────────────────────────────────── */
export function BookModal({ book, onClose }) {
  return (
    <NativeDialog isOpen={Boolean(book)} onRequestClose={onClose} labelledBy="book-modal-title" maxWidthClass="max-w-2xl">
      {book && (
        <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-2xl p-5 sm:p-7 shadow-2xl border-2 border-stone-300 max-h-[90dvh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer z-10"
            aria-label="Tutup catatan buku"
          >
            ✕
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 flex flex-col items-center">
              <div className="relative rounded-xl overflow-hidden bg-white p-3 border-2 border-stone-300 shadow-lg w-full max-w-[180px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-auto object-contain drop-shadow-md rounded"
                />
              </div>
              <span className={`mt-3 text-xs font-bold font-mono px-3 py-1 rounded-full border shadow-sm ${book.badgeClass}`}>
                {book.pillar}
              </span>
            </div>

            <div className="sm:col-span-8 flex flex-col">
              <span className="font-handwritten text-purple-700 text-lg font-bold">Catatan Pembelajaran</span>
              <h1 id="book-modal-title" className="font-display text-2xl font-black text-stone-900 leading-tight">
                {book.title}
              </h1>
              <p className="font-sans text-xs text-purple-900 font-bold mt-0.5">
                {book.author} {book.coAuthor && `• ${book.coAuthor}`}
              </p>
              <p className="font-sans text-xs text-stone-500 italic mt-0.5">{book.subtitle}</p>

              <div className="mt-4 bg-[#fef08a] p-3 rounded-xl border border-yellow-300 shadow-sm">
                <p className="font-handwritten text-slate-800 text-sm font-semibold leading-relaxed">
                  &ldquo;{book.quote}&rdquo;
                </p>
              </div>

              <div className="mt-3 p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-slate-700">
                <strong className="text-purple-900 block mb-1">Dampak dalam Rekayasa &amp; Operasional:</strong>
                <p className="leading-relaxed">{book.personalImpact}</p>
              </div>

              <div className="mt-4 space-y-2">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
                  3 Inti Pembelajaran:
                </span>
                {book.coreTakeaways.map((takeaway, tIdx) => (
                  <div key={tIdx} className="p-2.5 rounded-lg bg-white border border-stone-200 text-xs">
                    <p className="font-bold text-stone-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                      {takeaway.label}
                    </p>
                    <p className="text-stone-600 text-[11px] mt-0.5 pl-3">{takeaway.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </NativeDialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   3. Activity Photo Lightbox Modal (Keyboard Arrow Navigation)
───────────────────────────────────────────────────────────── */
export function GalleryLightboxModal({ photos, activeIdx, setActiveIdx, onClose }) {
  const isOpen = activeIdx !== null && photos[activeIdx]

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIdx((prev) => (prev - 1 + photos.length) % photos.length)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIdx((prev) => (prev + 1) % photos.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, photos.length, setActiveIdx])

  const current = isOpen ? photos[activeIdx] : null

  return (
    <NativeDialog isOpen={Boolean(isOpen)} onRequestClose={onClose} labelledBy="gallery-modal-title" maxWidthClass="max-w-3xl">
      {current && (
        <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-2xl p-5 sm:p-7 shadow-2xl border-2 border-stone-300 max-h-[92dvh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-base transition-colors cursor-pointer z-20"
            aria-label="Tutup galeri foto"
          >
            ✕
          </button>

          <div className="flex items-center justify-between pr-10 mb-3">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-200">
              Dokumentasi Kegiatan #{String(activeIdx + 1).padStart(2, '0')} dari {photos.length}
            </span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-sm ${current.tagColor}`}>
              {current.tag}
            </span>
          </div>

          <div className="relative rounded-xl overflow-hidden bg-black flex items-center justify-center border-2 border-stone-300 shadow-xl max-h-[55vh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.url}
              alt={current.title}
              width={current.width || 720}
              height={current.height || 1280}
              className="w-auto max-w-full h-auto max-h-[55vh] object-contain"
            />

            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx - 1 + photos.length) % photos.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/90 text-white flex items-center justify-center transition-all cursor-pointer text-sm"
              aria-label="Foto sebelumnya"
            >
              ◀
            </button>
            <button
              type="button"
              onClick={() => setActiveIdx((activeIdx + 1) % photos.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/90 text-white flex items-center justify-center transition-all cursor-pointer text-sm"
              aria-label="Foto berikutnya"
            >
              ▶
            </button>
          </div>

          <div className="mt-4 bg-white p-4 rounded-xl border border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
              <h1 id="gallery-modal-title" className="font-display font-extrabold text-slate-900 text-lg">
                {current.title}
              </h1>
              <span className="text-xs font-semibold text-purple-900">{current.category}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{current.description}</p>
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            {photos.map((p, idx) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Lihat foto ${p.title}`}
                className={`w-14 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  activeIdx === idx
                    ? 'border-purple-600 ring-2 ring-purple-300 scale-105'
                    : 'border-stone-300 opacity-60 hover:opacity-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.url}
                  alt={p.title}
                  width={p.width || 720}
                  height={p.height || 1280}
                  style={{ objectPosition: p.objectPosition || '50% 35%' }}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </NativeDialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   4. Certificate Visual Lightbox, Syllabus & Approval Modal
───────────────────────────────────────────────────────────── */
export function CertificateModal({ cert, onClose, onRequestDocuments }) {
  const [pageIdx, setPageIdx] = useState(0)

  useEffect(() => {
    setPageIdx(0)
  }, [cert?.id])

  const pages = cert?.pages?.length
    ? cert.pages
    : cert?.previewImage
    ? [{ label: 'Sertifikat Resmi', url: cert.previewImage, width: cert.imageWidth || 1200, height: cert.imageHeight || 849 }]
    : []

  useEffect(() => {
    if (!cert || pages.length <= 1) return undefined
    const total = pages.length
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setPageIdx((prev) => (prev - 1 + total) % total)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setPageIdx((prev) => (prev + 1) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cert, pages.length])

  const currentPage = pages[pageIdx] || pages[0] || null

  return (
    <NativeDialog isOpen={Boolean(cert)} onRequestClose={onClose} labelledBy="cert-modal-title" maxWidthClass="max-w-4xl">
      {cert && (
        <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-2xl p-5 sm:p-7 shadow-2xl border-2 border-stone-300 max-h-[92dvh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer z-20"
            aria-label="Tutup modal sertifikat"
          >
            ✕
          </button>

          <div className="flex flex-wrap items-center gap-2 pr-10 mb-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
              <i className="fa-solid fa-circle-check mr-1 text-emerald-600" aria-hidden="true" />
              Verified Credential
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-200">
              {cert.category}
            </span>
            {cert.isNew && (
              <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 border border-amber-300">
                BARU • DES 2026
              </span>
            )}
          </div>

          <h1 id="cert-modal-title" className="text-xl sm:text-2xl font-display font-black text-slate-900 pr-8">
            {cert.title}
          </h1>
          <p className="text-xs sm:text-sm text-purple-900 font-semibold mt-0.5">
            {cert.providerName} • {cert.duration} • {cert.issuedDate}
          </p>

          {currentPage && (
            <div className="mt-4 space-y-2.5">
              {pages.length > 1 && (
                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Halaman sertifikat">
                  {pages.map((p, idx) => (
                    <button
                      type="button"
                      key={p.url}
                      role="tab"
                      aria-selected={pageIdx === idx}
                      onClick={() => setPageIdx(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                        pageIdx === idx
                          ? 'bg-purple-800 text-white shadow-sm'
                          : 'bg-white text-slate-700 hover:bg-purple-50 border border-stone-200'
                      }`}
                    >
                      <i className={idx === 0 ? 'fa-solid fa-certificate' : 'fa-solid fa-list-check'} aria-hidden="true" />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="relative rounded-2xl overflow-clip bg-stone-900/5 border-2 border-stone-300 shadow-lg flex items-center justify-center p-2 sm:p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentPage.url}
                  alt={`${cert.title} — ${currentPage.label}`}
                  width={currentPage.width || 1200}
                  height={currentPage.height || 849}
                  className="w-full h-auto max-h-[58vh] object-contain rounded-lg shadow-sm bg-white"
                />

                {pages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setPageIdx((pageIdx - 1 + pages.length) % pages.length)}
                      aria-label="Halaman sertifikat sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/90 text-white flex items-center justify-center text-sm cursor-pointer transition"
                    >
                      ◀
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageIdx((pageIdx + 1) % pages.length)}
                      aria-label="Halaman sertifikat berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/90 text-white flex items-center justify-center text-sm cursor-pointer transition"
                    >
                      ▶
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {cert.syllabus && cert.syllabus.length > 0 && (
            <div className="mt-4 p-4 rounded-xl bg-white border border-stone-200">
              <p className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                <i className="fa-solid fa-book-open text-purple-700" aria-hidden="true" />
                <span>Materi / Kurikulum Pelatihan:</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cert.syllabus.map((topic) => (
                  <span
                    key={topic}
                    className="text-[11px] font-semibold bg-purple-50 text-purple-950 border border-purple-200 px-2.5 py-1 rounded-lg"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 p-4 rounded-xl bg-white border border-stone-200 space-y-3 text-xs">
            <div>
              <span className="text-slate-500 font-medium block mb-1">ID / Nomor Kredensial Resmi:</span>
              <code className="font-mono font-bold text-slate-900 bg-stone-100 px-2.5 py-1 rounded inline-block break-all">
                {cert.credentialId}
              </code>
            </div>

            {cert.url && (
              <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-600">
                  Verifikasi keaslian langsung di portal resmi <strong>{cert.providerName}</strong>:
                </span>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-2 rounded-lg transition"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  <span>Verifikasi Resmi {cert.providerName}</span>
                </a>
              </div>
            )}
          </div>

          <div className="mt-4 p-4 sm:p-5 rounded-xl bg-purple-50/80 border border-purple-200 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-800 text-white flex items-center justify-center text-base shrink-0">
                <i className="fa-solid fa-shield-halved" aria-hidden="true" />
              </div>
              <div className="text-xs text-slate-700 leading-relaxed">
                <p className="font-bold text-purple-950 text-sm">
                  Butuh File PDF Asli Resolusi Penuh?
                </p>
                <p className="mt-1">
                  {cert.addressRedacted
                    ? 'Pratinjau di atas menampilkan sertifikat asli dengan alamat rumah disamarkan demi privasi. Rekruter/HRD dapat mengajukan salinan PDF resmi utuh melalui persetujuan Elga.'
                    : 'Pratinjau visual sertifikat dapat dilihat langsung di atas. Apabila HRD/Rekruter memerlukan berkas PDF bertanda tangan elektronik asli untuk verifikasi berkas, silakan ajukan persetujuan Elga.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const title = cert.title
                  onClose()
                  onRequestDocuments?.(['sertifikat-pdf'], `Sertifikat: ${title} (${cert.credentialId})`)
                }}
                className="inline-flex items-center gap-2 bg-[#5B2C91] hover:bg-[#4C2882] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
              >
                <i className="fa-solid fa-lock text-[11px]" aria-hidden="true" />
                <span>Ajukan Salinan PDF Resmi via Persetujuan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </NativeDialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   5. Project UI Showcase & Enterprise PRD Modal
───────────────────────────────────────────────────────────── */
export function ProjectModal({ project, onClose }) {
  const [screenshotIdx, setScreenshotIdx] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    setScreenshotIdx(0)
    setActiveTab('overview')
  }, [project?.id])

  useEffect(() => {
    if (!project?.screenshots?.length) return undefined
    const total = project.screenshots.length
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setScreenshotIdx((prev) => (prev - 1 + total) % total)
      } else if (e.key === 'ArrowRight') {
        setScreenshotIdx((prev) => (prev + 1) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project])

  return (
    <NativeDialog isOpen={Boolean(project)} onRequestClose={onClose} labelledBy="project-modal-title" maxWidthClass="max-w-5xl">
      {project && (
        <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-3xl p-4 sm:p-7 shadow-2xl border-2 border-stone-300 max-h-[94dvh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-base transition-colors cursor-pointer z-20 shadow-sm"
            aria-label="Tutup showcase proyek"
          >
            ✕
          </button>

          <div className="flex flex-wrap items-center gap-2 pr-10 mb-2">
            <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${project.badgeColor}`}>
              {project.badge}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-200">
              {project.category}
            </span>
            {project.verifiedBadge && (
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
                <i className={`${project.verifiedIcon || 'fa-solid fa-circle-check text-emerald-700'} text-[11px]`} aria-hidden="true" />
                <span>{project.verifiedBadge}</span>
              </span>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
            <div>
              <h1 id="project-modal-title" className="text-xl sm:text-2xl font-display font-black text-slate-900">
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm text-purple-900 font-semibold mt-0.5">
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-purple-950 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition shadow-sm"
              >
                <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              {project.prdUrl && (
                <a
                  href={project.prdUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 text-xs font-bold px-3 py-1.5 rounded-xl transition shadow-sm"
                >
                  <i className="fa-solid fa-file-lines text-xs text-purple-700" aria-hidden="true" />
                  <span>PRD.md</span>
                </a>
              )}
              {project.archUrl && (
                <a
                  href={project.archUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-1.5 rounded-xl transition shadow-sm"
                >
                  <i className="fa-solid fa-sitemap text-xs text-amber-700" aria-hidden="true" />
                  <span>Arsitektur</span>
                </a>
              )}
            </div>
          </div>

          {project.screenshots && project.screenshots.length > 0 && (
            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {project.screenshots.map((s, idx) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => setScreenshotIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                      screenshotIdx === idx
                        ? 'bg-purple-700 text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-purple-50 border border-stone-200'
                    }`}
                  >
                    <i className={s.type === 'mobile' ? 'fa-solid fa-mobile-screen' : 'fa-solid fa-display'} aria-hidden="true" />
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-2 border-stone-300 shadow-xl max-h-[55vh] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.screenshots[screenshotIdx]?.url || project.previewImage}
                  alt={project.screenshots[screenshotIdx]?.label || project.title}
                  className="w-full h-auto max-h-[55vh] object-contain"
                />
                {project.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setScreenshotIdx((screenshotIdx - 1 + project.screenshots.length) % project.screenshots.length)}
                      aria-label="Layar sebelumnya"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center text-xs cursor-pointer"
                    >
                      ◀
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreenshotIdx((screenshotIdx + 1) % project.screenshots.length)}
                      aria-label="Layar berikutnya"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center text-xs cursor-pointer"
                    >
                      ▶
                    </button>
                  </>
                )}
                <div className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-sm text-white text-[11px] px-3 py-1.5 rounded-lg flex items-center justify-between">
                  <span className="font-medium truncate mr-2">
                    {project.screenshots[screenshotIdx]?.desc}
                  </span>
                  <span className="font-mono text-[10px] text-purple-300 shrink-0">
                    {screenshotIdx + 1} / {project.screenshots.length}
                  </span>
                </div>
              </div>
            </div>
          )}

          {project.prd && (
            <div className="mb-4">
              <div role="tablist" aria-label="Detail proyek" className="flex items-center gap-1 sm:gap-2 p-1 bg-stone-200/80 rounded-2xl overflow-x-auto border border-stone-300">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    activeTab === 'overview'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/60'
                  }`}
                >
                  <i className="fa-solid fa-list-check" aria-hidden="true" />
                  <span>Ringkasan &amp; Modul Fitur</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'prd'}
                  onClick={() => setActiveTab('prd')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    activeTab === 'prd'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/60'
                  }`}
                >
                  <i className="fa-solid fa-bullseye" aria-hidden="true" />
                  <span>{project.prdTabLabel || 'PRD & Konsep Produk'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'workflow'}
                  onClick={() => setActiveTab('workflow')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    activeTab === 'workflow'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/60'
                  }`}
                >
                  <i className="fa-solid fa-network-wired" aria-hidden="true" />
                  <span>Cara Kerja &amp; Alur</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'tech'}
                  onClick={() => setActiveTab('tech')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    activeTab === 'tech'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/60'
                  }`}
                >
                  <i className="fa-solid fa-code" aria-hidden="true" />
                  <span>Bahasa &amp; Tech Stack</span>
                </button>
              </div>
            </div>
          )}

          {(!project.prd || activeTab === 'overview') && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 text-sm sm:text-base">
                      <i className="fa-solid fa-circle-info text-purple-600" aria-hidden="true" /> Deskripsi Sistem &amp; Latar Belakang
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">{project.description}</p>
                  </div>
                  <div className="md:w-72 shrink-0 bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                    <h3 className="font-bold text-slate-900 mb-2 text-xs flex items-center gap-1.5">
                      <i className="fa-solid fa-layer-group text-purple-600" aria-hidden="true" /> Stack Inti:
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="bg-white text-purple-900 border border-purple-200 font-mono text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {project.fullFeatures ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                      <i className="fa-solid fa-cubes text-amber-500" aria-hidden="true" /> Modul &amp; Fitur Operasional Lengkap
                    </h2>
                    <span className="text-[11px] font-mono text-slate-500">
                      {project.fullFeatures.length} Modul Terintegrasi
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.fullFeatures.map((m, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm hover:border-purple-300 transition-colors">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <h3 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center text-xs shrink-0">
                              <i className={m.icon || 'fa-solid fa-layer-group'} aria-hidden="true" />
                            </span>
                            <span className="truncate">{m.module || m.title}</span>
                          </h3>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${m.badgeColor || 'bg-purple-100 text-purple-800 border-purple-200'}`}>
                            {m.badge || 'Fitur'}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {(m.items || m.capabilities || []).map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <i className="fa-solid fa-circle-check text-emerald-600 text-[11px] mt-0.5 shrink-0" aria-hidden="true" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-white p-5 rounded-2xl border border-stone-200">
                  <h2 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 text-sm">
                    <i className="fa-solid fa-star text-amber-500" aria-hidden="true" /> Fitur Utama &amp; Keunggulan
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <i className="fa-solid fa-check text-emerald-600 text-xs mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {project.prd && activeTab === 'prd' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-amber-50 via-white to-purple-50 p-5 rounded-2xl border-2 border-amber-300/80 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-amber-200/60">
                  <h2 className="font-black text-amber-950 text-sm sm:text-base flex items-center gap-2">
                    <i className="fa-solid fa-compass-drafting text-amber-600" aria-hidden="true" /> Latar Belakang &amp; Filosofi Sistem
                  </h2>
                  <span className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 font-mono text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
                    <i className="fa-solid fa-bolt text-[11px]" aria-hidden="true" /> {project.prd.targetSLA}
                  </span>
                </div>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                  &ldquo;{project.prd.philosophy}&rdquo;
                </p>
              </div>

              {project.prd.kpis && project.prd.kpis.length > 0 && (
                <div>
                  <h2 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
                    <i className="fa-solid fa-gauge-high text-blue-600" aria-hidden="true" /> Metrik &amp; KPI Terukur
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.prd.kpis.map((k, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-2xl border border-blue-200 shadow-sm">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{k.metric}</p>
                        <p className="font-mono font-black text-sm text-blue-800 mt-0.5">{k.target}</p>
                        <p className="text-xs text-slate-600 mt-1">{k.achieve}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-triangle-exclamation text-rose-600" aria-hidden="true" /> Problem Statements &amp; Tantangan Utama
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(project.prd.problemStatements || []).map((prob, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center text-sm shrink-0">
                            <i className={prob.icon || 'fa-solid fa-triangle-exclamation'} aria-hidden="true" />
                          </span>
                          <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-stone-200">
                            {prob.badge || 'Tantangan'}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-xs sm:text-sm leading-tight mb-1.5">{prob.title}</h3>
                        <p className="text-slate-600 text-xs leading-relaxed">{prob.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {project.prd.userRoles && project.prd.userRoles.length > 0 && (
                <div>
                  <h2 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
                    <i className="fa-solid fa-users text-purple-600" aria-hidden="true" /> Aktor &amp; Peran Pengguna (User Roles)
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {project.prd.userRoles.map((role, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
                        <div className="mb-2.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${role.badgeColor || 'bg-purple-100 text-purple-800 border-purple-200'}`}>
                            {role.badge || 'Role'}
                          </span>
                          <h3 className="font-bold text-slate-900 text-xs sm:text-sm mt-1">{role.role}</h3>
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {(role.tasks || []).map((task, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <i className="fa-solid fa-caret-right text-purple-600 text-xs mt-0.5 shrink-0" aria-hidden="true" />
                              <span className="leading-snug">{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {project.workflow && activeTab === 'workflow' && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-100">
                  <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-md ${project.workflow.primaryColor || 'bg-emerald-600'} text-white flex items-center justify-center text-xs`}>
                      <i className={project.workflow.primaryIcon || 'fa-solid fa-right-to-bracket'} aria-hidden="true" />
                    </span>
                    <span>{project.workflow.primaryTitle || 'Alur Operasional Utama'}</span>
                  </h2>
                  <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                    {project.workflow.primaryBadge || 'Core Pipeline'}
                  </span>
                </div>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${(project.workflow.primarySteps || project.workflow.checkInSteps || []).length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-2.5`}>
                  {(project.workflow.primarySteps || project.workflow.checkInSteps || []).map((s, idx, arr) => (
                    <div key={idx} className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`font-mono text-xs font-black px-1.5 py-0.5 rounded ${project.workflow.primaryStepColor || 'text-emerald-700 bg-emerald-100'}`}>
                            {s.step}
                          </span>
                          {idx < arr.length - 1 && <i className="fa-solid fa-arrow-right text-[10px] text-stone-400 hidden lg:block" aria-hidden="true" />}
                        </div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1 leading-tight">{s.name}</h3>
                        <p className="text-[11px] text-slate-600 leading-snug">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-100">
                  <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-md ${project.workflow.secondaryColor || 'bg-purple-600'} text-white flex items-center justify-center text-xs`}>
                      <i className={project.workflow.secondaryIcon || 'fa-solid fa-right-from-bracket'} aria-hidden="true" />
                    </span>
                    <span>{project.workflow.secondaryTitle || 'Alur Pemrosesan Lanjutan'}</span>
                  </h2>
                  <span className="text-[10px] font-mono font-bold bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-md">
                    {project.workflow.secondaryBadge || 'Execution Pipeline'}
                  </span>
                </div>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${(project.workflow.secondarySteps || project.workflow.checkOutSteps || []).length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-2.5`}>
                  {(project.workflow.secondarySteps || project.workflow.checkOutSteps || []).map((s, idx, arr) => (
                    <div key={idx} className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`font-mono text-xs font-black px-1.5 py-0.5 rounded ${project.workflow.secondaryStepColor || 'text-purple-700 bg-purple-100'}`}>
                            {s.step}
                          </span>
                          {idx < arr.length - 1 && <i className="fa-solid fa-arrow-right text-[10px] text-stone-400 hidden lg:block" aria-hidden="true" />}
                        </div>
                        <h3 className="font-bold text-slate-900 text-xs mb-1 leading-tight">{s.name}</h3>
                        <p className="text-[11px] text-slate-600 leading-snug">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <h2 className="font-bold text-slate-900 text-sm sm:text-base mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-cubes-stacked text-purple-600" aria-hidden="true" /> Arsitektur Sistem Terlapis (Layered Resilience)
                </h2>
                <div className="space-y-2">
                  {(project.workflow.backendArchitecture || []).map((arch, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-purple-50/50 border border-purple-100 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{arch.layer}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{arch.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {project.techStackDetails && activeTab === 'tech' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(project.techStackDetails || []).map((cat, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
                    <h2 className="font-bold text-slate-900 text-xs sm:text-sm mb-2.5 flex items-center gap-2">
                      <i className={`${cat.icon} ${cat.color}`} aria-hidden="true" />
                      <span>{cat.category}</span>
                    </h2>
                    <div className="space-y-2">
                      {(cat.items || []).map((it, i) => (
                        <div key={i} className="text-xs border-b border-stone-100 pb-1.5 last:border-b-0 last:pb-0">
                          <span className="font-mono font-bold text-slate-900 text-[11px] bg-stone-100 px-1.5 py-0.5 rounded mr-1.5">
                            {it.name}
                          </span>
                          <span className="text-slate-600 text-[11px] leading-relaxed">— {it.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {project.databaseSchema && (
                <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                      <i className="fa-solid fa-table-cells text-emerald-600" aria-hidden="true" /> {project.databaseSchema.title}
                    </h2>
                    <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                      {project.databaseSchema.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3 leading-relaxed">{project.databaseSchema.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {(project.databaseSchema.tables || []).map((t, idx) => (
                      <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                        <span className="font-mono font-bold text-purple-900 block mb-1">{t.name}</span>
                        <p className="text-[11px] font-mono text-slate-600">{t.fields}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-purple-950 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-sm"
              >
                <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                <span>Buka Repositori GitHub</span>
              </a>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 font-bold text-xs px-3.5 py-2.5 rounded-xl transition"
              >
                <i className="fa-solid fa-play text-[10px]" aria-hidden="true" />
                <span>Minta Demo Live</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer"
            >
              Tutup Modal
            </button>
          </div>
        </div>
      )}
    </NativeDialog>
  )
}

/* ─────────────────────────────────────────────────────────────
   6. Locked Credential Approval Request Modal (Ijazah & Petikan Nilai)
───────────────────────────────────────────────────────────── */
export function DocumentAccessModal({ isOpen, initialDocIds, contextNote, lang = 'id', onClose }) {
  const formRef = useRef(null)
  const [selectedDocs, setSelectedDocs] = useState(['ijazah', 'petikan-nilai'])
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
  })
  const [docError, setDocError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [feedbackMsg, setFeedbackMsg] = useState('')
  const [fallbackLinks, setFallbackLinks] = useState(null)

  useEffect(() => {
    if (!isOpen) return
    const defaults =
      Array.isArray(initialDocIds) && initialDocIds.length > 0
        ? initialDocIds
        : LOCKED_DOCUMENTS.filter((d) => d.defaultChecked).map((d) => d.id)
    setSelectedDocs(defaults)
    setDocError('')
    setStatus('idle')
    setFeedbackMsg('')
    setFallbackLinks(null)
    if (contextNote) {
      setForm((prev) => ({
        ...prev,
        message:
          lang === 'id'
            ? `Permintaan akses dokumen (${contextNote}) untuk keperluan verifikasi rekrutmen.`
            : `Requesting access to private credentials (${contextNote}) for recruitment verification.`,
      }))
    }
  }, [isOpen, initialDocIds, contextNote, lang])

  useEffect(() => {
    if (!isOpen || !formRef.current) return undefined
    return attachDeferredFormValidation(formRef.current)
  }, [isOpen])

  const toggleDoc = (id) => {
    setDocError('')
    setSelectedDocs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const getSelectedDocLabels = () =>
    LOCKED_DOCUMENTS.filter((d) => selectedDocs.includes(d.id)).map((d) =>
      lang === 'id' ? d.labelId : d.labelEn
    )

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validateSelectionAndForm = () => {
    if (selectedDocs.length === 0) {
      setDocError(
        lang === 'id'
          ? 'Pilih minimal satu dokumen yang ingin diajukan.'
          : 'Please select at least one requested document.'
      )
      const firstCheckbox = formRef.current?.querySelector('input[type="checkbox"]')
      firstCheckbox?.focus()
      return false
    }
    const formEl = formRef.current
    if (formEl && !formEl.checkValidity()) {
      const firstInvalid = formEl.querySelector(':invalid')
      firstInvalid?.focus()
      formEl.reportValidity?.()
      return false
    }
    return true
  }

  const handleSubmitEmail = async (e) => {
    e.preventDefault()
    if (!validateSelectionAndForm()) return

    const requestedLabels = getSelectedDocLabels()
    const trimmedNote =
      form.message.trim() ||
      (lang === 'id'
        ? 'Mohon persetujuan unduh dokumen resmi untuk proses verifikasi rekrutmen.'
        : 'Requesting approval to receive the selected official credentials for hiring verification.')

    const computedFallbackLinks = buildEmailLinks({
      recipient: CONTACT_DESTINATION_EMAIL,
      subject: `[Permintaan Dokumen Privat] ${form.name.trim()}${
        form.organization.trim() ? ` (${form.organization.trim()})` : ''
      }`,
      body: `Halo Elga,\n\nNama: ${form.name.trim()}\nEmail Balasan: ${form.email.trim()}${
        form.organization.trim() ? `\nInstansi: ${form.organization.trim()}` : ''
      }\n\nDokumen yang diminta:\n- ${requestedLabels.join('\n- ')}\n\nCatatan: ${trimmedNote}`,
    })

    setStatus('sending')
    setFeedbackMsg('')
    setFallbackLinks(computedFallbackLinks)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          organization: form.organization,
          requestedDocs: requestedLabels,
          scope: 'document_request',
          message: `Dokumen diminta:\n- ${requestedLabels.join('\n- ')}\n\nCatatan: ${trimmedNote}`,
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (data.success) {
        setStatus('success')
        setFeedbackMsg(
          data.message ||
            (lang === 'id'
              ? 'Permintaan akses berhasil dikirim ke Gmail Elga. Salinan dokumen yang disetujui akan dikirim langsung ke email Anda.'
              : 'Access request delivered to Elga’s Gmail. Approved files will be sent directly to your email.')
        )
        return
      }

      if (data.gmailComposeUrl || data.mailtoUrl) {
        setFallbackLinks({
          gmailComposeUrl: data.gmailComposeUrl || computedFallbackLinks.gmailComposeUrl,
          mailtoUrl: data.mailtoUrl || computedFallbackLinks.mailtoUrl,
        })
      }
      setStatus('error')
      setFeedbackMsg(
        data.message ||
          (lang === 'id'
            ? 'Pengiriman via server terkendala. Gunakan tombol Kirim via Gmail Web, Aplikasi Email, atau WhatsApp di bawah.'
            : 'Server email delivery encountered an issue. Please use Gmail Web, Email App, or WhatsApp below.')
      )
    } catch {
      setStatus('error')
      setFeedbackMsg(
        lang === 'id'
          ? 'Koneksi jaringan terputus. Silakan kirim langsung via Gmail Web, Aplikasi Email, atau WhatsApp di bawah.'
          : 'Network error occurred. Please send directly via Gmail Web, Email App, or WhatsApp below.'
      )
    }
  }

  const buildWhatsAppRequestUrl = () => {
    const labels = getSelectedDocLabels()
    const docText = labels.length > 0 ? labels.map((l) => `- ${l}`).join('\n') : '- Ijazah & Petikan Nilai'
    const text =
      lang === 'id'
        ? `Halo Elga, saya ${form.name.trim() || '[Nama HRD/Rekruter]'}${
            form.organization.trim() ? ` dari ${form.organization.trim()}` : ''
          } (${form.email.trim() || '[Email Anda]'}) ingin memohon persetujuan unduh dokumen privat:\n${docText}${
            form.message.trim() ? `\n\nKeperluan: ${form.message.trim()}` : ''
          }`
        : `Hi Elga, I am ${form.name.trim() || '[Recruiter Name]'}${
            form.organization.trim() ? ` from ${form.organization.trim()}` : ''
          } (${form.email.trim() || '[Your Email]'}) requesting approval to receive your private credentials:\n${docText}${
            form.message.trim() ? `\n\nPurpose: ${form.message.trim()}` : ''
          }`
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`
  }

  return (
    <NativeDialog isOpen={isOpen} onRequestClose={onClose} labelledBy="doc-access-title" maxWidthClass="max-w-2xl">
      {isOpen && (
        <div className="relative w-full bg-[#FAF7F2] text-stone-900 rounded-2xl p-5 sm:p-7 shadow-2xl border-2 border-purple-200 max-h-[92dvh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer z-10"
          aria-label={lang === 'id' ? 'Tutup permintaan dokumen' : 'Close credential request'}
        >
          ✕
        </button>

        <div className="pr-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300">
            <i className="fa-solid fa-lock text-purple-700" aria-hidden="true" />
            {lang === 'id' ? 'Akses Melalui Persetujuan Pemilik' : 'Owner-Approved Document Access'}
          </span>
          <h1 id="doc-access-title" className="text-xl sm:text-2xl font-display font-black text-slate-900 mt-2">
            {lang === 'id'
              ? 'Ajukan Unduh Ijazah, Petikan Nilai & Dokumen Privat'
              : 'Request Diploma, Transcript & Private Credentials'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            {lang === 'id'
              ? 'Hanya CV resmi yang tersedia untuk unduhan publik. Demi keamanan data pribadi (NIK, NIM, & alamat), Ijazah, Petikan Nilai, dan berkas pendukung tidak disimpan di server web dan dikirimkan langsung oleh Elga setelah persetujuan.'
              : 'Only the official Resume (CV) is publicly downloadable. To protect sensitive identity data (ID numbers, student ID, home address), Diploma, Academic Transcript, and supporting letters are never stored publicly and are sent manually by Elga upon approval.'}
          </p>
        </div>

        <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-emerald-950 font-semibold">
            <i className="fa-solid fa-file-check text-emerald-700 mr-1.5" aria-hidden="true" />
            {lang === 'id' ? 'Hanya butuh CV terbaru?' : 'Only need the latest CV?'}
          </span>
          <a
            href={CV_PDF_URL}
            download="CV-Elga-Alfareza-SKom.pdf"
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg transition"
          >
            <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
            <span>{lang === 'id' ? 'Langsung Unduh CV (PDF)' : 'Download CV PDF Now'}</span>
          </a>
        </div>

        <form
          ref={formRef}
          aria-labelledby="doc-access-title"
          onSubmit={handleSubmitEmail}
          className="mt-4 space-y-4 bg-white p-4 sm:p-5 rounded-xl border border-stone-200"
        >
          <fieldset className="space-y-2">
            <legend className="text-xs font-bold text-slate-900 mb-1.5 block">
              {lang === 'id' ? 'Pilih Dokumen Privat yang Diminta *' : 'Select Private Documents Needed *'}
            </legend>
            <div className="grid grid-cols-1 gap-2">
              {LOCKED_DOCUMENTS.map((doc) => {
                const checkboxId = `req-doc-${doc.id}`
                const checked = selectedDocs.includes(doc.id)
                return (
                  <div
                    key={doc.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition min-h-[44px] ${
                      checked
                        ? 'bg-purple-50/80 border-purple-300'
                        : 'bg-stone-50/70 border-stone-200 hover:border-purple-200'
                    }`}
                  >
                    <input
                      id={checkboxId}
                      type="checkbox"
                      name="requestedDocs"
                      value={doc.id}
                      checked={checked}
                      onChange={() => toggleDoc(doc.id)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-purple-800"
                    />
                    <label htmlFor={checkboxId} className="text-xs cursor-pointer flex-1 leading-snug">
                      <span className="font-bold text-slate-900 block">
                        {lang === 'id' ? doc.labelId : doc.labelEn}
                      </span>
                      <span className="text-[11px] text-slate-600 block mt-0.5">
                        {lang === 'id' ? doc.descId : doc.descEn}
                      </span>
                    </label>
                  </div>
                )
              })}
            </div>
            {docError && (
              <div role="alert" className="text-xs font-semibold text-red-700 flex items-center gap-1.5 pt-1">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                <span>{docError}</span>
              </div>
            )}
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col">
              <label htmlFor="doc-req-name" className="text-xs font-bold text-slate-900 mb-0.5">
                {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
              </label>
              <span id="doc-req-name-hint" className="text-[11px] text-slate-500 mb-1">
                {lang === 'id' ? 'Minimal 2 karakter' : 'At least 2 characters'}
              </span>
              <input
                id="doc-req-name"
                name="name"
                type="text"
                autoFocus
                required
                minLength={2}
                autoComplete="name"
                aria-describedby="doc-req-name-hint"
                data-error="doc-req-name-error"
                placeholder={lang === 'id' ? 'Contoh: Sari / HRD PT Maju' : 'e.g. Alex Morgan / HR'}
                value={form.name}
                onChange={handleFieldChange}
                className="scrapbook-input"
              />
              <div id="doc-req-name-error" className="field-error-msg">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                <span>{lang === 'id' ? 'Mohon isi nama lengkap Anda.' : 'Please enter your full name.'}</span>
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="doc-req-org" className="text-xs font-bold text-slate-900 mb-0.5">
                {lang === 'id' ? 'Perusahaan / Instansi' : 'Company / Organization'}
              </label>
              <span id="doc-req-org-hint" className="text-[11px] text-slate-500 mb-1">
                {lang === 'id' ? 'Opsional, membantu verifikasi' : 'Optional, helps verify purpose'}
              </span>
              <input
                id="doc-req-org"
                name="organization"
                type="text"
                autoComplete="organization"
                aria-describedby="doc-req-org-hint"
                placeholder={lang === 'id' ? 'Contoh: PT Telkom / BUMN' : 'e.g. Tech Company Inc.'}
                value={form.organization}
                onChange={handleFieldChange}
                className="scrapbook-input"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="doc-req-email" className="text-xs font-bold text-slate-900 mb-0.5">
              {lang === 'id' ? 'Email Pengiriman File *' : 'Delivery Email Address *'}
            </label>
            <span id="doc-req-email-hint" className="text-[11px] text-slate-500 mb-1">
              {lang === 'id'
                ? 'Salinan dokumen akan dikirim ke alamat ini setelah disetujui (format: nama@perusahaan.com)'
                : 'Approved files will be sent to this address (format: name@company.com)'}
            </span>
            <input
              id="doc-req-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="doc-req-email-hint"
              data-error="doc-req-email-error"
              placeholder="hrd@perusahaan.com"
              value={form.email}
              onChange={handleFieldChange}
              className="scrapbook-input"
            />
            <div id="doc-req-email-error" className="field-error-msg">
              <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
              <span>{lang === 'id' ? 'Masukkan alamat email yang valid.' : 'Please enter a valid email address.'}</span>
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="doc-req-msg" className="text-xs font-bold text-slate-900 mb-0.5">
              {lang === 'id' ? 'Keperluan / Catatan' : 'Purpose / Note'}
            </label>
            <span id="doc-req-msg-hint" className="text-[11px] text-slate-500 mb-1">
              {lang === 'id'
                ? 'Sebutkan posisi lamaran atau keperluan verifikasi latar belakang'
                : 'Mention the role or background verification purpose'}
            </span>
            <textarea
              id="doc-req-msg"
              name="message"
              rows={2}
              aria-describedby="doc-req-msg-hint"
              placeholder={
                lang === 'id'
                  ? 'Contoh: Untuk proses verifikasi administrasi posisi IT Support / Full Stack Developer.'
                  : 'e.g. Background verification for IT Operations / Full Stack Developer role.'
              }
              value={form.message}
              onChange={handleFieldChange}
              className="scrapbook-input"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#5B2C91] hover:bg-[#4C2882] disabled:opacity-60 text-white font-bold text-xs px-4 py-3 rounded-xl transition cursor-pointer shadow-sm"
            >
              <i
                className={status === 'sending' ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'}
                aria-hidden="true"
              />
              <span>
                {status === 'sending'
                  ? lang === 'id'
                    ? 'Mengirim Permintaan...'
                    : 'Sending Request...'
                  : lang === 'id'
                  ? 'Kirim Permintaan ke Gmail Elga'
                  : 'Send Request via Email'}
              </span>
            </button>

            <a
              href={buildWhatsAppRequestUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold text-xs px-4 py-3 rounded-xl transition shadow-sm"
            >
              <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
              <span>{lang === 'id' ? 'Minta Persetujuan via WhatsApp' : 'Request via WhatsApp'}</span>
            </a>
          </div>

          {status === 'success' && (
            <div role="status" className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <i className="fa-solid fa-circle-check text-emerald-600" aria-hidden="true" />
                <span>{lang === 'id' ? 'Permintaan Akses Terkirim' : 'Access Request Sent'}</span>
              </p>
              <p>{feedbackMsg}</p>
            </div>
          )}

          {status === 'error' && (
            <EmailFallbackAlert
              lang={lang}
              feedbackMsg={feedbackMsg}
              gmailComposeUrl={fallbackLinks?.gmailComposeUrl}
              mailtoUrl={fallbackLinks?.mailtoUrl}
              whatsappUrl={buildWhatsAppRequestUrl()}
              compact
            />
          )}
        </form>
        </div>
      )}
    </NativeDialog>
  )
}
