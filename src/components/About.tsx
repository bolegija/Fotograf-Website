'use client';
import { useEffect, useRef } from 'react';
import { about, site } from '@/data/site';
import { Photo } from './Photo';

/** O meni: portret u sredini, tekst sa strana, veliko ime ispod (prilagodi se širini). GSAP animacija ide sa skrolom. */
export function About() {
  const root = useRef<HTMLElement>(null);

  // Ime se prilagodi širini: kratko ostaje veliko kao u CSS-u, dugo se smanji tačno toliko da stane u jedan red.
  useEffect(() => {
    const name = root.current?.querySelector<HTMLElement>('.me__name');
    if (!name) return;
    let raf = 0;
    const fit = () => {
      name.style.fontSize = '';
      const room = name.clientWidth;
      const need = name.scrollWidth;
      if (need > room) {
        const size = parseFloat(getComputedStyle(name).fontSize);
        name.style.fontSize = `${Math.floor(size * (room / need) * 0.98)}px`;
      }
    };
    const onResize = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(onResize);
    ro.observe(name);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    let revert = () => {};
    let cancelled = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const { SplitText } = await import('gsap/SplitText');
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = root.current!;
        const split = new SplitText(el.querySelector('.me__name'), { type: 'chars', mask: 'chars' });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom bottom', scrub: 0.8 },
          defaults: { ease: 'none' },
        });
        tl.fromTo(el.querySelector('.me__portrait'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
          .fromTo(el.querySelector('.me__portrait .photo'), { scale: 1.25 }, { scale: 1, duration: 1.4 }, 0)
          .fromTo(el.querySelectorAll('.me__side'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }, 0.45)
          .fromTo(split.chars, { yPercent: 105 }, { yPercent: 0, duration: 0.7, stagger: 0.05 }, 0.55);
        return () => split.revert();
      });
      revert = () => mm.revert();
    })();
    return () => { cancelled = true; revert(); };
  }, []);

  return (
    <section ref={root} className="me" id="o-meni" aria-labelledby="me-title">
      <div className="me__row">
        <span className="me__portrait">
          <Photo src={about.portrait.src} alt={about.portrait.alt} />
        </span>

        <div className="me__side me__side--r">
          <p className="me__short">{about.short}</p>
          <p className="me__role">{site.role}</p>
        </div>
      </div>

      <h2 id="me-title" className="me__name">{about.name}</h2>
    </section>
  );
}
