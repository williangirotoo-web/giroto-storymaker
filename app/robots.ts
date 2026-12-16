import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/orcamento', '/api/'] }],
    sitemap: 'https://eternamoments.com.br/sitemap.xml',
  }
}
