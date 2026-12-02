export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://my-portofolio-blond-gamma.vercel.app'
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/cv'],
        disallow: ['/admin', '/api/admin'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
