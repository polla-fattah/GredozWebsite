import { MetadataRoute } from 'next'
import { TEAM_MEMBERS_DATA } from '@/lib/team-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gredoz.krd'
  const locales = ['ku', 'ar', 'en']
  
  const staticRoutes = [
    '',
    '/services',
    '/about',
    '/team',
    '/contact',
  ]

  const memberRoutes = TEAM_MEMBERS_DATA.map((member) => `/team/${member.slug}`)
  const allRoutes = [...staticRoutes, ...memberRoutes]
  
  const sitemapEntries: MetadataRoute.Sitemap = []
  
  allRoutes.forEach((route) => {
    const languageAlternates = {
      ku: `${baseUrl}/ku${route}`,
      ar: `${baseUrl}/ar${route}`,
      en: `${baseUrl}/en${route}`,
      'x-default': `${baseUrl}/ku${route}`,
    }

    locales.forEach((locale) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : route.startsWith('/team/') ? 'monthly' : 'weekly',
        priority: route === '' ? 1.0 : route.startsWith('/team/') ? 0.7 : 0.9,
        alternates: {
          languages: languageAlternates,
        },
      })
    })
  })

  return sitemapEntries
}
