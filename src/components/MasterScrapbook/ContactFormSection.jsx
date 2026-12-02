'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { attachDeferredFormValidation } from '@/utils/deferredFormValidation'
import {
  WHATSAPP_URL,
  EMAIL_ADDRESS,
  LINKEDIN_URL,
  GITHUB_URL,
  CV_PDF_URL,
} from '@/data/portfolioData'

export default function ContactFormSection({ lang, copy, onRequestDocuments }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: 'operations',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | success | activation | error
  const [feedbackMsg, setFeedbackMsg] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const formRef = useRef(null)

  useEffect(() => attachDeferredFormValidation(formRef.current), [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard blocked
    }
  }

  const handleChange = (e) => {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formEl = formRef.current
    if (formEl && !formEl.checkValidity()) {
      const firstInvalid = formEl.querySelector(':invalid')
      firstInvalid?.focus()
      formEl.reportValidity?.()
      return
    }

    setStatus('sending')
    setFeedbackMsg('')

    try {
      const serverRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const serverData = await serverRes.json().catch(() => ({}))

      if (serverData.success) {
        if (serverData.needsActivation) {
          setStatus('activation')
          setFeedbackMsg(serverData.message)
        } else {
          setStatus('success')
          setFeedbackMsg(serverData.message)
          setForm({ name: '', email: '', scope: 'operations', message: '' })
          formEl?.reset()
        }
        return
      }

      setStatus('error')
      setFeedbackMsg(
        serverData.message ||
          (lang === 'id'
            ? 'Pengiriman pesan terkendala. Silakan hubungi saya langsung via Email atau WhatsApp.'
            : 'Failed to deliver message. Please reach out directly via Email or WhatsApp.')
      )
    } catch {
      setStatus('error')
      setFeedbackMsg(
        lang === 'id'
          ? 'Koneksi jaringan terputus. Silakan hubungi saya langsung via Email atau WhatsApp.'
          : 'Network error occurred. Please contact me directly via Email or WhatsApp.'
      )
    }
  }

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-20 relative overflow-hidden outline-none"
    >
      <div className="absolute top-12 left-10 opacity-70 hidden sm:block pointer-events-none" aria-hidden="true">
        <svg className="-rotate-12" fill="none" height="60" viewBox="0 0 100 80" width="80">
          <path d="M10 50 Q 40 20 80 15" fill="none" stroke="#7c3aed" strokeDasharray="3 3" strokeWidth="2" />
          <path d="M80 15 L70 28 L85 22 L92 10 Z" fill="#5B2C91" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border-2 border-purple-200">
          <div className="washi-tape-purple absolute -top-4 left-1/4 w-36 h-6 -rotate-2 z-10" />
          <div className="washi-tape-tan absolute -bottom-3 right-1/4 w-36 h-6 rotate-2 z-10" />

          <div className="text-center max-w-2xl mx-auto">
            <span className="font-handwritten text-purple-700 text-3xl font-bold">
              Let&apos;s Connect &amp; Collaborate!
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 mt-1">
              {copy.contactTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              {copy.contactSub}
            </p>
          </div>

          {/* 4 Direct Contact Cards (including GitHub!) */}
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <a
              className="p-4 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200 transition group flex flex-col items-center"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition">
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3">WhatsApp</h3>
              <p className="text-xs text-slate-600 mt-0.5 font-mono">+62 852-3820-8849</p>
              <span className="text-xs font-semibold text-emerald-700 mt-2">
                {lang === 'id' ? 'Chat Sekarang →' : 'Chat Now →'}
              </span>
            </a>

            <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200 flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-purple-700 text-white flex items-center justify-center text-lg shadow-md">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3">Email Resmi</h3>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="text-xs text-slate-600 hover:text-purple-800 mt-0.5 truncate max-w-full font-mono hover:underline"
              >
                {EMAIL_ADDRESS}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-purple-800 bg-white hover:bg-purple-100 px-3 py-1 rounded-full border border-purple-200 transition cursor-pointer"
              >
                <i className={copiedEmail ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-copy'} aria-hidden="true" />
                <span>{copiedEmail ? (lang === 'id' ? 'Email Tersalin' : 'Copied') : (lang === 'id' ? 'Salin Email' : 'Copy Email')}</span>
              </button>
            </div>

            <a
              className="p-4 rounded-2xl bg-indigo-50/80 hover:bg-indigo-100 border border-indigo-200 transition group flex flex-col items-center"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-11 h-11 rounded-full bg-indigo-700 text-white flex items-center justify-center text-lg shadow-md group-hover:scale-110 transition">
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3">LinkedIn</h3>
              <p className="text-xs text-slate-600 mt-0.5 font-mono">in/elga-alfareza</p>
              <span className="text-xs font-semibold text-indigo-700 mt-2">
                {lang === 'id' ? 'Lihat Profil →' : 'View Profile →'}
              </span>
            </a>

            <a
              className="p-4 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-300 transition group flex flex-col items-center"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center text-lg shadow-md group-hover:scale-110 transition">
                <i className="fa-brands fa-github" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3">GitHub</h3>
              <p className="text-xs text-slate-600 mt-0.5 font-mono">@ElgaAlfarza</p>
              <span className="text-xs font-semibold text-slate-800 mt-2">
                {lang === 'id' ? 'Lihat Repositori →' : 'View Repositories →'}
              </span>
            </a>
          </div>

          {/* Direct CV PDF Download + Printable Online Resume + Request Private Docs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-800 to-indigo-800 hover:from-purple-900 hover:to-indigo-900 text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
              href={CV_PDF_URL}
              download="CV-Elga-Alfareza-SKom.pdf"
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
              <span>{copy.cvCta}</span>
            </a>
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-900 border-2 border-purple-300 px-6 py-3.5 rounded-full font-bold text-sm shadow-sm transition transform hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-print text-purple-700" aria-hidden="true" />
              <span>{lang === 'id' ? 'Pratinjau / Cetak CV Online' : 'View / Print Online CV'}</span>
            </Link>
            <button
              type="button"
              onClick={() => onRequestDocuments?.(['ijazah', 'petikan-nilai'])}
              className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-950 border-2 border-amber-300 px-5 py-3.5 rounded-full font-bold text-sm shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <i className="fa-solid fa-lock text-amber-800 text-xs" aria-hidden="true" />
              <span>{lang === 'id' ? 'Ajukan Ijazah & Petikan Nilai' : 'Request Diploma & Transcript'}</span>
            </button>
          </div>

          {/* Direct Message Form wired to /api/contact */}
          <div className="mt-10 pt-8 border-t border-purple-200/80">
            <div className="max-w-3xl mx-auto">
              <div className="mb-5 text-center sm:text-left">
                <h3 id="contact-form-heading" className="font-display font-extrabold text-xl text-slate-900 flex items-center justify-center sm:justify-start gap-2">
                  <i className="fa-regular fa-paper-plane text-purple-700" aria-hidden="true" />
                  <span>{copy.formHeading}</span>
                </h3>
                <p className="text-xs text-slate-600 mt-1">{copy.formSub}</p>
              </div>

              <form
                ref={formRef}
                aria-labelledby="contact-form-heading"
                onSubmit={handleSubmit}
                className="space-y-4 bg-[#FAF7F2] p-5 sm:p-7 rounded-2xl border border-purple-200"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-xs font-bold text-slate-900 mb-0.5">
                      {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                    </label>
                    <span id="name-hint" className="text-[11px] text-slate-500 mb-1.5">
                      {lang === 'id' ? 'Nama Anda atau perusahaan' : 'Your name or company'}
                    </span>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder={lang === 'id' ? 'Contoh: Budi Pratama / HRD' : 'e.g. Alex Morgan / Tech Recruiter'}
                      aria-describedby="name-hint"
                      data-error="name-error"
                      value={form.name}
                      onChange={handleChange}
                      className="scrapbook-input"
                    />
                    <div id="name-error" className="field-error-msg">
                      <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                      <span>
                        {lang === 'id'
                          ? 'Mohon isi nama lengkap (minimal 2 karakter).'
                          : 'Please enter your name (at least 2 characters).'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="email" className="text-xs font-bold text-slate-900 mb-0.5">
                      {lang === 'id' ? 'Alamat Email *' : 'Email Address *'}
                    </label>
                    <span id="email-hint" className="text-[11px] text-slate-500 mb-1.5">
                      {lang === 'id' ? 'Format: nama@perusahaan.com' : 'Format: name@company.com'}
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="nama@perusahaan.com"
                      aria-describedby="email-hint"
                      data-error="email-error"
                      value={form.email}
                      onChange={handleChange}
                      className="scrapbook-input"
                    />
                    <div id="email-error" className="field-error-msg">
                      <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                      <span>
                        {lang === 'id'
                          ? 'Masukkan alamat email yang valid.'
                          : 'Please enter a valid email address.'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="scope" className="text-xs font-bold text-slate-900 mb-1.5">
                    {lang === 'id' ? 'Keperluan / Topik Diskusi' : 'Topic / Collaboration Scope'}
                  </label>
                  <select
                    id="scope"
                    name="scope"
                    value={form.scope}
                    onChange={handleChange}
                    className="scrapbook-input"
                  >
                    <option value="operations">
                      {lang === 'id'
                        ? 'Rekrutmen Full-Time (Full Stack / AI / IT Operations)'
                        : 'Full-Time Recruitment (Full Stack / AI / IT Operations)'}
                    </option>
                    <option value="document_request">
                      {lang === 'id'
                        ? 'Permintaan Akses Dokumen Privat (Ijazah, Petikan Nilai & Surat Kerja)'
                        : 'Private Credential Access Request (Diploma, Transcript & Work Letters)'}
                    </option>
                    <option value="fullstack">
                      {lang === 'id'
                        ? 'Pengembangan Aplikasi Web Full Stack'
                        : 'Full Stack Web Application Development'}
                    </option>
                    <option value="multimedia">
                      {lang === 'id'
                        ? 'Desain Photoshop & Video Editing Multimedia'
                        : 'Adobe Photoshop Design & Video Editing'}
                    </option>
                    <option value="ml">
                      {lang === 'id'
                        ? 'Riset & Implementasi AI / Machine Learning'
                        : 'AI / Machine Learning Implementation'}
                    </option>
                    <option value="simbank">
                      {lang === 'id'
                        ? 'Operasional Server Simbank & Quality Control'
                        : 'Simbank Server Operations & Quality Control'}
                    </option>
                    <option value="other">
                      {lang === 'id' ? 'Kolaborasi atau Pertanyaan Umum' : 'General Collaboration / Inquiry'}
                    </option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="message" className="text-xs font-bold text-slate-900 mb-0.5">
                    {lang === 'id' ? 'Pesan *' : 'Message *'}
                  </label>
                  <span id="message-hint" className="text-[11px] text-slate-500 mb-1.5">
                    {lang === 'id'
                      ? 'Tuliskan informasi posisi, kebutuhan proyek, atau permintaan demo live'
                      : 'Share role details, project requirements, or request a live walkthrough'}
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    placeholder={
                      lang === 'id'
                        ? 'Halo Elga, kami ingin mendiskusikan peluang kerja sama / rekrutmen...'
                        : 'Hi Elga, we would like to discuss a role or project collaboration...'
                    }
                    aria-describedby="message-hint"
                    data-error="message-error"
                    value={form.message}
                    onChange={handleChange}
                    className="scrapbook-input"
                  />
                  <div id="message-error" className="field-error-msg">
                    <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                    <span>
                      {lang === 'id'
                        ? 'Mohon tuliskan pesan minimal 10 karakter.'
                        : 'Please enter at least 10 characters.'}
                    </span>
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    {lang === 'id'
                      ? 'Pesan dikirim aman via server langsung ke Gmail Elga.'
                      : 'Delivered directly to Elga’s Gmail inbox.'}
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center justify-center gap-2 bg-purple-800 hover:bg-purple-900 disabled:opacity-60 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition cursor-pointer"
                  >
                    <i
                      className={
                        status === 'sending' ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'
                      }
                      aria-hidden="true"
                    />
                    <span>
                      {status === 'sending'
                        ? lang === 'id'
                          ? 'Mengirim Pesan...'
                          : 'Sending...'
                        : lang === 'id'
                        ? 'Kirim Pesan'
                        : 'Send Message'}
                    </span>
                  </button>
                </div>

                {status === 'success' && (
                  <div role="status" className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <i className="fa-solid fa-circle-check text-emerald-600" aria-hidden="true" />
                      <span>{lang === 'id' ? 'Pesan Berhasil Terkirim' : 'Message Sent'}</span>
                    </p>
                    <p>{feedbackMsg}</p>
                  </div>
                )}

                {status === 'activation' && (
                  <div role="status" className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs space-y-1">
                    <p className="font-bold">Konfirmasi Aktivasi Form (1x)</p>
                    <p>{feedbackMsg}</p>
                  </div>
                )}

                {status === 'error' && (
                  <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-2">
                    <p className="font-bold">{lang === 'id' ? 'Pengiriman Terkendala' : 'Delivery Issue'}</p>
                    <p>{feedbackMsg}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(`Kontak Portofolio: ${form.name || 'Pengunjung'}`)}&body=${encodeURIComponent(form.message || '')}`}
                        className="inline-flex items-center gap-1.5 bg-white text-slate-900 border border-red-300 px-3 py-1.5 rounded-lg font-bold"
                      >
                        Kirim via Aplikasi Email
                      </a>
                      <a
                        href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Halo Elga, saya ${form.name || ''}. ${form.message || ''}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-bold"
                      >
                        Lanjut via WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
