'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import { cta, hero } from '@/data/site';
import { Photo } from './Photo';
import { CONTACT } from '@/lib/prefill';

// Brzine fotografija pri skrolu (u % njihove visine): svaka putuje svojim tempom, kao na Locomotive sajtovima.
const SPEED = [-6, -14, -3, -10];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    let revert = () => {};
    let cancelled = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add({ big: '(min-width: 700px)', motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
        const { big, motion } = ctx.conditions as { big: boolean; motion: boolean };
        if (!motion) return;
        const el = root.current!;
        const k = big ? 1 : 0.5; // na telefonu upola mirnije
        const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
        el.querySelectorAll<HTMLElement>('.strip li').forEach((li, i) => {
          gsap.to(li, { yPercent: SPEED[i] * k, ease: 'none', scrollTrigger: st });
          // Fotografija unutar okvira klizi sporije od okvira, pa izgleda kao da gledamo kroz prozor.
          gsap.fromTo(li.querySelector('.photo'), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: st });
        });
        // Tekst zaostaje i blijedi, fotografije ga prestižu.
        gsap.to(el.querySelectorAll('.hero__title, .hero__text, .hero__btn, .hero__reply'), {
          y: 48 * k, opacity: 0, ease: 'none', stagger: 0.04,
          scrollTrigger: { trigger: el, start: 'top top', end: '40% top', scrub: true },
        });
      });
      revert = () => mm.revert();
    })();
    return () => { cancelled = true; revert(); };
  }, []);

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">{hero.title}</h1>
      <p className="hero__text">{hero.body}</p>
      <a className="btn btn--solid hero__btn" href={CONTACT}><span>{cta}</span></a>
      <p className="hero__reply">{hero.reply}</p>

      <ul className="strip" aria-label="Izdvojene fotografije">
        {hero.photos.map((p, i) => (
          <li key={p.alt} style={{ '--i': i } as CSSProperties}>
            <span className="frame">
              <Photo src={p.src} alt={p.alt} eager={i < 2} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
