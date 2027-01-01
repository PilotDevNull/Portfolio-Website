import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import Nav from '@/components/Nav';
import Motion from '@/components/Motion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: '/' },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon-32x32.png', sizes: '32x32' }], apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'profile',
    url: site.url,
    title: `${site.name} | ${site.title}`,
    description: site.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${site.name}, ${site.title}` }],
  },
  twitter: { card: 'summary_large_image', title: `${site.name} | ${site.title}`, description: site.description, images: ['/og.jpg'] },
};

export const viewport: Viewport = { themeColor: '#060a12', width: 'device-width', initialScale: 1 };

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  email: `mailto:${site.email}`,
  alumniOf: 'University of KwaZulu-Natal',
  address: { '@type': 'PostalAddress', addressLocality: 'Durban', addressCountry: 'ZA' },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Marks JS as available, so pop-in states only apply when they can be undone */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Nav />
        <Motion />
        <main id="main">{children}</main>
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "946c2709f5d54394a2f0c4a073ea2909"}'
        />
      </body>
    </html>
  );
}
