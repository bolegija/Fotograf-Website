'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { cta, hero } from '@/data/site';
import { Photo } from './Photo';
import { CONTACT } from '@/lib/prefill';

export function Hero() {
  // Poslije ulaska fotografija traka krene u beskonačnu petlju (kopije su skrivene od čitača ekrana).
  const [loop, setLoop] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoop(true), 1200); return () => clearTimeout(t); }, []);
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">{hero.title}</h1>
      <p className="hero__text">{hero.body}</p>
      <a className="btn btn--solid hero__btn" href={CONTACT}><span>{cta}</span></a>
      <p className="hero__reply">{hero.reply}</p>

      <ul className={`strip${loop ? ' is-loop' : ''}`} aria-label="Izdvojene fotografije" style={{ '--n': hero.photos.length } as CSSProperties}>
        {hero.photos.map((p, i) => (
          <li key={p.alt} style={{ '--i': i } as CSSProperties}>
            <span className="frame">
              <Photo src={p.src} alt={p.alt} eager={i < 2} />
            </span>
          </li>
        ))}
        {loop && hero.photos.map((p, i) => (
          <li key={`kopija-${i}`} aria-hidden="true">
            <span className="frame">
              <Photo src={p.src} alt="" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
