import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: `Kontakt i upit | ${site.name}, fotograf`,
  description: 'Pošaljite upit za vjenčanje, rođendan, krštenje ili porodično slavlje. Odgovaram u roku od 24 sata.',
  alternates: { canonical: '/kontakt/' },
};

// Forma za upit na svojoj stranici: dugmad „Pošalji upit” vode ovdje umjesto da skrolaju do dna početne.
export default function KontaktPage() {
  return (
    <>
      <a className="skip-link" href="#main">Preskoči na sadržaj</a>
      <Header />
      <main id="main">
        <span id="top" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
