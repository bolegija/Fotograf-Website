'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import { footer } from '@/data/site';
import { Photo } from './Photo';

/** Tri fotografije složene jedna na drugu; kad podnožje uđe u ekran, rašire se u lepezu. */
export function FooterStack() {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ul ref={ref} className="ft__stack" aria-label="Fotografije">
      {footer.photos.map((p, i) => (
        <li key={p.alt} style={{ '--i': i } as CSSProperties}>
          <Photo src={p.src} alt={p.alt} />
        </li>
      ))}
    </ul>
  );
}
