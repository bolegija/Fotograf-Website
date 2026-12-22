import type { CSSProperties } from 'react';
import { cta, hero } from '@/data/site';
import { Photo } from './Photo';
import { CONTACT } from '@/lib/prefill';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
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
