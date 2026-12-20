'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import { testimonials } from '@/data/site';

// Gdje kartica završi (u širinama kartice) i nagib. Na računaru se razmaknu u red, pa se svaki citat čita i na kraju;
// na tabletu i telefonu padaju jedna na drugu, a čita se ona koja je upravo stigla.
const SPOTS = [
  { x: -1.9, y: 0.05, r: -4 },
  { x: -0.95, y: -0.08, r: 3 },
  { x: 0, y: 0.06, r: -2 },
  { x: 0.95, y: -0.06, r: 4 },
  { x: 1.9, y: 0.07, r: -3 },
];
const TONES = ['dark', 'light', 'grey', 'light', 'dark'];

/** Utisci: sekcija se zalijepi za ekran, a kartice dolijeću jedna po jedna dok se skrola (GSAP ScrollTrigger). */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const items = testimonials.items;

  useEffect(() => {
    let revert = () => {};
    let cancelled = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = root.current!;
        const cards = gsap.utils.toArray<HTMLElement>('.tst__card', el);
        // Bez pin-a: sekcija je visoka, a scena unutra je ljepljiva (CSS sticky), pa se stranica ne pomjera ni za piksel.
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
        });
        cards.forEach((c, k) => {
          tl.from(c, { y: () => innerHeight * 0.9, rotate: k % 2 ? 12 : -12, duration: 1 }, k * 0.85);
        });
        tl.to({}, { duration: 0.4 });
        return () => {};
      });
      revert = () => mm.revert();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    })();
    return () => { cancelled = true; revert(); };
  }, []);

  return (
    <section ref={root} className="tst" id="utisci" aria-labelledby="tst-title" style={{ '--n': items.length } as CSSProperties}>
      <div className="tst__pin">
      <div className="tst__head">
        <h2 id="tst-title" className="h2">{testimonials.title}</h2>
      </div>

      <ul className="tst__stage">
        {items.map((t, k) => {
          const s = SPOTS[k % SPOTS.length];
          return (
            <li
              key={t.name}
              className={`tst__card tst__card--${TONES[k % TONES.length]}`}
              style={{ '--x': s.x, '--y': s.y, '--r': `${s.r}deg`, zIndex: k + 1 } as CSSProperties}
            >
              <blockquote className="tst__quote"><p>{t.quote}</p></blockquote>
              <p className="tst__by">
                <span className="tst__name">{t.name}</span>
                <span className="tst__occ">{t.occasion}</span>
              </p>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
