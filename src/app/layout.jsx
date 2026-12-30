import '../index.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://my-portofolio-blond-gamma.vercel.app'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Elga Alfareza, S.Kom. | Full Stack Developer, Multimedia & AI Specialist',
    template: '%s | Elga Alfareza, S.Kom.',
  },
  description:
    'Portofolio Resmi Elga Alfareza, S.Kom. — Lulusan S1 Ilmu Komputer Universitas Bumigora (IPK 3.76 Cum Laude). Full Stack Developer (Next.js, React, Python), Adobe Photoshop & Video Editor, AI/CNN Researcher (Jurnal SINTA 4), dan System Operator SIM Bank (uCloudlink BMS).',
  keywords: [
    'Elga Alfareza',
    'Full Stack Developer',
    'AI Specialist',
    'Next.js Developer',
    'Machine Learning CNN',
    'SINTA 4',
    'Universitas Bumigora',
    'Photoshop Video Editor',
    'Denpasar Bali',
    'Sumbawa Besar NTB',
  ],
  authors: [{ name: 'Elga Alfareza, S.Kom.', url: SITE_URL }],
  creator: 'Elga Alfareza, S.Kom.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    url: SITE_URL,
    siteName: 'Elga Alfareza Portfolio',
    title: 'Elga Alfareza, S.Kom. | Full Stack Developer, Multimedia & AI Specialist',
    description:
      'Portofolio karya Full Stack Web, Fintech Kuantitatif, Computer Vision (SINTA 4), Multimedia Kreatif (Photoshop & Video Editing), dan pengalaman operasional sistem TI.',
    images: [
      {
        url: '/assets/elga-graduation-studio.webp',
        width: 962,
        height: 1024,
        alt: 'Elga Alfareza, S.Kom. — Full Stack Developer & AI Specialist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elga Alfareza, S.Kom. | Full Stack Developer & AI Specialist',
    description:
      'Lulusan S1 Ilmu Komputer (IPK 3.76 Cum Laude). Full Stack Developer, Multimedia Editor, dan Peneliti AI Jurnal SINTA 4.',
    images: ['/assets/elga-graduation-studio.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Elga Alfareza, S.Kom.',
  url: SITE_URL,
  email: 'mailto:elgaalfarezabumigora@gmail.com',
  jobTitle: 'Full Stack Developer & AI Specialist',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universitas Bumigora',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Denpasar',
    addressRegion: 'Bali',
    addressCountry: 'ID',
  },
  homeLocation: {
    '@type': 'Place',
    name: 'Sumbawa Besar, Nusa Tenggara Barat, Indonesia',
  },
  sameAs: [
    'https://linkedin.com/in/elga-alfareza',
    'https://github.com/ElgaAlfarza',
    'https://www.tiktok.com/@ur_bigboz',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Kalam:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Caveat:wght@600;700&family=Lilita+One&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="paper-texture text-slate-800 antialiased overflow-x-clip selection:bg-purple-300 selection:text-purple-950 font-sans">
        {children}
      </body>
    </html>
  )
}
