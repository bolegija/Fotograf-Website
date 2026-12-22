import { SmoothScroll } from '@/components/SmoothScroll';
import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant/300.css';
import '@fontsource/cormorant/400.css';
import '@fontsource/cormorant/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import './globals.css';
import { site } from '@/data/site';

const title = `${site.name} | Fotograf vjenčanja i proslava, ${site.city}`;
const description = 'Fotograf vjenčanja, rođendana, krštenja i porodičnih slavlja iz Sarajeva. Snimam i van grada. Slobodni termini za 2027.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  // Slika za dijeljenje linka (WhatsApp, Facebook, Viber): public/og.jpg, 1200×630. PLACEHOLDER: ubaciti pravu fotografiju.
  openGraph: { type: 'website', locale: 'bs_BA', url: '/', siteName: site.name, title, description, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${site.name}, ${site.role.toLowerCase()}` }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
};

// Podaci za Google: ko je fotograf, gdje radi i kako ga kontaktirati.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description,
  url: site.url,
  image: `${site.url}/og.jpg`,
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'BA' },
  areaServed: [site.city, 'Bosna i Hercegovina'],
  sameAs: [site.instagram],
  priceRange: 'od 300 KM', // PLACEHOLDER: uskladiti s paketima
};

export const viewport: Viewport = { themeColor: '#f4f4f2' };

const flags = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs">
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}<SmoothScroll /></body>
    </html>
  );
}
