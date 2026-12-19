import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import 'lenis/dist/lenis.css';
import '../theme/tokens.css';
import '../index.css';
import '../styles/app-shell.css';
import '../styles/effects.css';
import '../styles/layout.css';
import '../styles/sections.css';
import '../styles/responsive.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://sachinnp.netlify.app/'),
  title: {
    default: 'Sachinn P | Backend & AI Software Engineer',
    template: '%s | Sachinn P',
  },
  description:
    'Official portfolio of Sachinn P, a backend and AI software engineer from Namakkal, Tamil Nadu. Find Sachinn P on LinkedIn at /in/sachinn-p/.',
  keywords: [
    'Sachinn P',
    'Sachinn P LinkedIn',
    'sachinn-p',
    'software engineer',
    'backend engineer',
    'AI engineer',
    'FastAPI',
    'Python',
    'React',
    'Docker',
    'system design',
    'portfolio',
  ],
  authors: [{ name: 'Sachinn P', url: 'https://www.linkedin.com/in/sachinn-p/' }],
  creator: 'Sachinn P',
  publisher: 'Sachinn P',
  applicationName: 'Sachinn P Portfolio',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'jfAhRNcFeDTjJBgOKbJhs44cvWptga3qA2sfRnwyQHc',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: '/',
    title: 'Sachinn P | Backend & AI Software Engineer',
    description:
      'Official portfolio of Sachinn P, focused on backend systems, AI wrangling, source code craft, and system design.',
    siteName: 'Sachinn P Portfolio',
    locale: 'en_US',
    profile: {
      firstName: 'Sachinn',
      lastName: 'P',
      username: 'sachinn-p',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sachinn P | Backend & AI Software Engineer',
    description:
      'Official portfolio of Sachinn P, focused on backend systems, AI wrangling, source code craft, and system design.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0705',
  colorScheme: 'dark',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.linkedin.com/in/sachinn-p/#person',
  name: 'Sachinn P',
  alternateName: ['Sachinn-p', 'sachinn-p'],
  jobTitle: 'Software Engineer',
  description:
    'Backend and AI software engineer focused on backend systems, AI wrangling, source code craft, and system design.',
  email: 'mailto:sachinn2413@gmail.com',
  url: 'https://sachinnp.netlify.app/',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Namakkal',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  knowsAbout: [
    'Backend Engineering',
    'FastAPI',
    'Python',
    'React',
    'Docker',
    'AI Systems',
    'System Design',
    'AWS',
    'Kubernetes',
    'Terraform',
    'WebRTC',
    'WebSockets',
    'LLM Integration',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Kongunadu College of Engineering & Technology',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'ClosedCircuit AI Pvt Ltd',
  },
  award: 'Winner — HACK $ DAY, a global hackathon by 0xDay',
  identifier: [
    {
      '@type': 'PropertyValue',
      propertyID: 'LinkedIn profile ID',
      value: 'sachinn-p',
      url: 'https://www.linkedin.com/in/sachinn-p/',
    },
    {
      '@type': 'PropertyValue',
      propertyID: 'GitHub username',
      value: 'Sachinn-p',
      url: 'https://github.com/Sachinn-p',
    },
  ],
  sameAs: ['https://www.linkedin.com/in/sachinn-p/', 'https://github.com/Sachinn-p'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.net.min.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
