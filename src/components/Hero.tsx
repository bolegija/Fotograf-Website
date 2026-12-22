'use client';
import { useState, type CSSProperties } from 'react';
import { cta, hero } from '@/data/site';
import { Photo } from './Photo';
import { CONTACT } from '@/lib/prefill';

/**
 * Hero: naslov, tekst, dugme i rok odgovora, a ispod njih traka fotografija koja polako i bez kraja
 * putuje ulijevo, kao vagoni. Traka ima dugme za pauzu; s mišem stane i dok je pokazivač iznad nje.
 */
export function Hero() {
  const [paused, setPaused] = useState(false);
  const row = (copy: boolean) => (
    <ul className="strip__row" aria-hidden={copy || undefined} aria-label={copy ? undefined : 'Izdvojene fotografije'}>
      {/* Fotografije dva puta u svakoj polovini, da traka bude šira od i najvećeg ekrana. */}
      {[...hero.photos, ...hero.photos].map((p, i) => {
        const extra = copy || i >= hero.photos.length;
        return (
          <li key={i} aria-hidden={(!copy && extra) || undefined} style={{ '--i': i } as CSSProperties}>
            <span className="frame">
              <Photo src={p.src} alt={extra ? '' : p.alt} eager={!copy && i < 3} />
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">{hero.title}</h1>
      <p className="hero__text">{hero.body}</p>
      <a className="btn btn--solid hero__btn" href={CONTACT}><span>{cta}</span></a>
      <p className="hero__reply">{hero.reply}</p>

      <div className={`strip${paused ? ' is-paused' : ''}`}>
        <div className="strip__track">{row(false)}{row(true)}</div>
        <button type="button" className="strip__pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Pokreni' : 'Pauza'}
        </button>
      </div>
    </section>
  );
}
