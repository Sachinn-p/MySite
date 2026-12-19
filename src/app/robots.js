export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://sachinnp.netlify.app/sitemap.xml',
    host: 'https://sachinnp.netlify.app',
  };
}
