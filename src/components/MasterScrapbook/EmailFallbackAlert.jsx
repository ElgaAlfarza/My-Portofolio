'use client'

/**
 * Shared accessible fallback alert with 1-click Gmail Web, mailto, and WhatsApp links.
 */
export default function EmailFallbackAlert({
  lang = 'id',
  feedbackMsg,
  gmailComposeUrl,
  mailtoUrl,
  whatsappUrl,
  compact = false,
}) {
  return (
    <div
      role="alert"
      className={`${compact ? 'p-3.5' : 'p-4'} rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs space-y-2.5`}
    >
      <p className="font-bold text-red-900 flex items-center gap-1.5">
        <i className="fa-solid fa-circle-exclamation text-red-700" aria-hidden="true" />
        <span>
          {lang === 'id' ? 'Kirim Langsung via Gmail / WhatsApp' : 'Send Directly via Gmail / WhatsApp'}
        </span>
      </p>
      <p className="text-slate-700 leading-relaxed">{feedbackMsg}</p>
      <div className="flex flex-wrap gap-2">
        {gmailComposeUrl && (
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#5B2C91] hover:bg-[#4C2882] text-white px-3.5 py-2 rounded-lg font-bold transition shadow-sm"
          >
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            <span>{lang === 'id' ? 'Buka Gmail Web (Siap Kirim)' : 'Open Gmail Web'}</span>
          </a>
        )}
        {mailtoUrl && (
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-100 text-slate-900 border border-stone-300 px-3.5 py-2 rounded-lg font-bold transition"
          >
            <i className="fa-regular fa-paper-plane" aria-hidden="true" />
            <span>{lang === 'id' ? 'Aplikasi Email' : 'Email App'}</span>
          </a>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#128C7E] hover:bg-[#075E54] text-white px-3.5 py-2 rounded-lg font-bold transition"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kirim via WhatsApp' : 'Send via WhatsApp'}</span>
          </a>
        )}
      </div>
    </div>
  )
}
