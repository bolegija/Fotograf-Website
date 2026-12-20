import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Gallery } from '@/components/Gallery';
import { Services } from '@/components/Services';
import { Packages } from '@/components/Packages';
import { Process } from '@/components/Process';
import { Band } from '@/components/Band';
import { About } from '@/components/About';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Preskoči na sadržaj</a>
      <Header />
      <main id="main">
        <Hero />
        <Gallery />
        <Services />
        <Packages />
        <Band />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
