import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { buildEmailLinks, CONTACT_DESTINATION_EMAIL } from '@/utils/emailCompose'

export const runtime = 'nodejs'

const SCOPE_LABELS = {
  operations: 'Full-Time IT Operations, Full Stack & AI Specialist',
  fullstack: 'Full Stack Web Application Development',
  multimedia: 'Adobe Photoshop & Video Editing Production',
  simbank: 'Server Simbank Infrastructure Management',
  ml: 'Machine Learning & CNN Systems Advisory',
  qc: 'Hardware & Software Quality Control Audit',
  document_request: 'Permintaan Persetujuan Unduh Dokumen Privat (Ijazah / Petikan Nilai)',
  other: 'General Inquiries / Professional Collaboration',
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatMailPayload({ name, email, organization, scopeLabel, isDocRequest, docsListText, message }) {
  const subject = isDocRequest
    ? `[Permintaan Dokumen Privat] ${name}${organization ? ` (${organization})` : ''}`
    : `[Portofolio Elga] Pesan Baru dari ${name} (${scopeLabel})`

  const textLines = [
    isDocRequest ? 'PERMINTAAN AKSES DOKUMEN PRIVAT' : 'PESAN BARU DARI PORTOFOLIO',
    '========================================',
    `Nama Pengirim  : ${name}`,
    `Email Balasan  : ${email}`,
    ...(organization ? [`Instansi/Perusahaan : ${organization}`] : []),
    `Keperluan      : ${scopeLabel}`,
    ...(docsListText ? [`Dokumen Diminta: ${docsListText}`] : []),
    '',
    'Pesan:',
    message,
  ]
  const textBody = textLines.join('\n')

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #1e293b; max-width: 620px; margin: 0 auto; border: 1px solid #ddd6fe; border-radius: 12px; overflow: hidden;">
      <div style="background: #5b2c91; color: #ffffff; padding: 16px 20px;">
        <h2 style="margin: 0; font-size: 16px;">${escapeHtml(
          isDocRequest ? 'Permintaan Akses Dokumen Privat' : 'Pesan Baru dari Portofolio Web'
        )}</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #e9d5ff;">my-portofolio-blond-gamma.vercel.app</p>
      </div>
      <div style="padding: 18px 20px; background: #ffffff; font-size: 13px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #64748b; width: 150px;"><strong>Nama</strong></td>
            <td style="padding: 6px 0;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #64748b;"><strong>Email Balasan</strong></td>
            <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #5b2c91;">${escapeHtml(email)}</a></td>
          </tr>
          ${
            organization
              ? `<tr><td style="padding: 6px 0; color: #64748b;"><strong>Instansi</strong></td><td style="padding: 6px 0;">${escapeHtml(organization)}</td></tr>`
              : ''
          }
          <tr>
            <td style="padding: 6px 0; color: #64748b;"><strong>Topik / Scope</strong></td>
            <td style="padding: 6px 0;">${escapeHtml(scopeLabel)}</td>
          </tr>
          ${
            docsListText
              ? `<tr><td style="padding: 6px 0; color: #64748b; vertical-align: top;"><strong>Dokumen</strong></td><td style="padding: 6px 0; font-weight: 600; color: #5b2c91;">${escapeHtml(docsListText)}</td></tr>`
              : ''
          }
        </table>
        <div style="background: #faf7f2; border: 1px solid #e7e5e4; border-radius: 8px; padding: 12px 14px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    </div>
  `.trim()

  return { subject, textBody, htmlBody }
}

function sanitizeHeaderText(value) {
  return String(value ?? '')
    .replace(/[\r\n\t"]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120)
}

async function sendViaGmailSmtp({ senderName, senderEmail, subject, textBody, htmlBody }) {
  const gmailUser = (process.env.GMAIL_USER || CONTACT_DESTINATION_EMAIL).trim()
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '')
  if (!gmailPass) return null

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  })

  const safeSenderName = sanitizeHeaderText(senderName) || 'Pengunjung Portofolio'

  await transporter.sendMail({
    from: {
      name: `Portofolio Elga (${safeSenderName})`,
      address: gmailUser,
    },
    to: CONTACT_DESTINATION_EMAIL,
    replyTo: {
      name: safeSenderName,
      address: senderEmail,
    },
    subject: sanitizeHeaderText(subject),
    text: textBody,
    html: htmlBody,
  })

  return 'gmail-smtp'
}

async function sendViaResend({ senderEmail, subject, textBody, htmlBody }) {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) return null

  const fromAddr = (process.env.RESEND_FROM_EMAIL || 'Portofolio Elga <onboarding@resend.dev>').trim()
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddr,
      to: [CONTACT_DESTINATION_EMAIL],
      reply_to: senderEmail,
      subject,
      text: textBody,
      html: htmlBody,
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Resend HTTP ${res.status}: ${errText}`)
  }

  return 'resend'
}

async function sendViaWeb3Forms({ senderName, senderEmail, subject, textBody }) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim()
  if (!accessKey) return null

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: senderName,
      email: senderEmail,
      subject,
      message: textBody,
      replyto: senderEmail,
      from_name: 'Portofolio Elga Alfareza',
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) {
    throw new Error(`Web3Forms error: ${data.message || res.status}`)
  }

  return 'web3forms'
}

export async function POST(request) {
  let body = {}
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, message: 'Format payload JSON tidak valid.' },
      { status: 400 }
    )
  }

  const cleanName = String(body.name || '').trim()
  const cleanEmail = String(body.email || '').trim()
  const cleanOrg = String(body.organization || '').trim()
  const cleanMessage = String(body.message || '').trim()
  const cleanScope = String(body.scope || 'operations').trim()

  if (!cleanName || cleanName.length < 2 || !cleanEmail || !cleanMessage || cleanMessage.length < 5) {
    return NextResponse.json(
      { success: false, message: 'Nama lengkap, email, dan pesan wajib diisi.' },
      { status: 400 }
    )
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(cleanEmail)) {
    return NextResponse.json(
      { success: false, message: 'Format alamat email tidak valid.' },
      { status: 400 }
    )
  }

  const scopeLabel = SCOPE_LABELS[cleanScope] || cleanScope || 'Umum'
  const isDocRequest = cleanScope === 'document_request'
  const docsListText = Array.isArray(body.requestedDocs)
    ? body.requestedDocs.filter(Boolean).join(', ')
    : typeof body.requestedDocs === 'string'
    ? body.requestedDocs.trim()
    : ''

  const { subject, textBody, htmlBody } = formatMailPayload({
    name: cleanName,
    email: cleanEmail,
    organization: cleanOrg,
    scopeLabel,
    isDocRequest,
    docsListText,
    message: cleanMessage,
  })

  const { gmailComposeUrl, mailtoUrl } = buildEmailLinks({
    recipient: CONTACT_DESTINATION_EMAIL,
    subject,
    body: textBody,
  })

  try {
    const provider =
      (await sendViaGmailSmtp({
        senderName: cleanName,
        senderEmail: cleanEmail,
        subject,
        textBody,
        htmlBody,
      })) ||
      (await sendViaResend({
        senderEmail: cleanEmail,
        subject,
        textBody,
        htmlBody,
      })) ||
      (await sendViaWeb3Forms({
        senderName: cleanName,
        senderEmail: cleanEmail,
        subject,
        textBody,
      }))

    if (!provider) {
      return NextResponse.json(
        {
          success: false,
          code: 'EMAIL_SERVICE_UNCONFIGURED',
          message:
            'Kirim email otomatis dari server belum diaktifkan (GMAIL_APP_PASSWORD belum terpasang di server). Klik "Buka Gmail Web" atau "Aplikasi Email" di bawah agar langsung terkirim ke elgaalfarezabumigora@gmail.com.',
          gmailComposeUrl,
          mailtoUrl,
        },
        { status: 503 }
      )
    }

    return NextResponse.json({
      success: true,
      provider,
      message: isDocRequest
        ? `Permintaan dokumen berhasil dikirim ke Gmail ${CONTACT_DESTINATION_EMAIL}! Elga akan meninjau dan membalas ke ${cleanEmail}.`
        : `Pesan berhasil dikirim langsung ke Gmail ${CONTACT_DESTINATION_EMAIL}! Elga akan segera membalas ke ${cleanEmail}.`,
    })
  } catch (error) {
    console.error('Error in /api/contact:', error.message || error)
    return NextResponse.json(
      {
        success: false,
        code: 'DELIVERY_FAILED',
        message:
          'Pengiriman otomatis server sedang mengalami kendala. Silakan kirim langsung via tombol Gmail Web, Aplikasi Email, atau WhatsApp di bawah.',
        gmailComposeUrl,
        mailtoUrl,
      },
      { status: 502 }
    )
  }
}
