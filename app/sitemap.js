import { specialitiesData, conditionsData, proceduresData, blogArticles } from '@/lib/data';

export default function sitemap() {
  const baseUrl = 'https://drsatyajitacharya.com';

  const staticRoutes = [
    '',
    '/about',
    '/specialities',
    '/conditions',
    '/procedures',
    '/sleep-medicine',
    '/awards',
    '/blog',
    '/contact',
    '/appointment',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const specialityRoutes = specialitiesData.map((s) => ({
    url: `${baseUrl}/specialities/${s.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const conditionRoutes = conditionsData.map((c) => ({
    url: `${baseUrl}/conditions/${c.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const procedureRoutes = proceduresData.map((p) => ({
    url: `${baseUrl}/procedures/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const blogRoutes = blogArticles.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...specialityRoutes,
    ...conditionRoutes,
    ...procedureRoutes,
    ...blogRoutes,
  ];
}

