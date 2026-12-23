'use client';
import { useEffect } from 'react';

/**
 * Blaga paralaksa dok se skrola: pozadinska fotografija završnog poziva i fotografije u Izdvojenim radovima
 * klize sporije od stranice. Samo kad posjetilac nije tražio manje pokreta (html.motion).
 */
export function ScrollParallax() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    let t = 0;
    const update = () => {
      t = 0;
      const h = innerHeight;
      const cl = document.querySelector<HTMLElement>('.cl');
      const bg = cl?.querySelector<HTMLElement>('.cl__photo');
      if (cl && bg) {
        const r = cl.getBoundingClientRect();
        if (r.bottom >= 0 && r.top <= h) {
          const k = (h - r.top) / (h + r.height);
          bg.style.transform = `translate3d(0, ${((k - 0.5) * 2 * 0.12 * r.height).toFixed(1)}px, 0)`;
        }
      }
      document.querySelectorAll<HTMLElement>('.works .work__frame').forEach((f) => {
        const r = f.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        const p = f.querySelector<HTMLElement>('.photo');
        if (!p) return;
        const k = (h - r.top) / (h + r.height);
        p.style.setProperty('--py', `${((k - 0.5) * 2 * 0.06 * r.height).toFixed(1)}px`);
      });
    };
    const queue = () => { if (!t) t = requestAnimationFrame(update); };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener('load', update);
    update();
    return () => {
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      removeEventListener('load', update);
      cancelAnimationFrame(t);
    };
  }, []);
  return null;
}
