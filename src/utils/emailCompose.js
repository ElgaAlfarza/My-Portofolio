export const CONTACT_DESTINATION_EMAIL = 'elgaalfarezabumigora@gmail.com'

/**
 * Build pre-filled Gmail Web compose and standard mailto fallback URLs.
 * @param {{ recipient?: string, subject?: string, body?: string }} params
 * @returns {{ gmailComposeUrl: string, mailtoUrl: string }}
 */
export function buildEmailLinks({ recipient = CONTACT_DESTINATION_EMAIL, subject = '', body = '' } = {}) {
  const encodedTo = encodeURIComponent(recipient)
  const encodedSubject = encodeURIComponent(subject)
  const encodedBody = encodeURIComponent(body)

  return {
    gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`,
    mailtoUrl: `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`,
  }
}
