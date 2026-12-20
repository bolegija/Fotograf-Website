import type { CSSProperties } from 'react';
import { cta, hero, site } from '@/data/site';
import { Photo } from './Photo';
import { TYPE, workId } from '@/lib/prefill';

export function Hero() {
  const words = site.name.split(' ');
  const longest = Math.max(...words.map((w) => w.length));

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">{site.name}, {site.role.toLowerCase()}</h1>

      <ul className="cats" aria-label="Šta snimam: radovi po vrsti proslave">
        {hero.categories.map((c, i) => (
          <li key={c} style={{ '--i': i } as CSSProperties}>
            <a href={`#${workId(TYPE[c] ?? c)}`}><span>{c}</span></a>
          </li>
        ))}
      </ul>

      <ul className="strip" aria-label="Izdvojene fotografije">
        {hero.photos.map((p, i) => (
          <li key={p.alt} style={{ '--i': i } as CSSProperties}>
            <span className="frame">
              <Photo src={p.src} alt={p.alt} eager={i === 0} />
            </span>
          </li>
        ))}
      </ul>

      <p className="hero__name" aria-hidden="true" style={{ '--w': longest } as CSSProperties}>
        {words.map((w, i) => (
          <span key={w + i} style={{ '--i': i } as CSSProperties}><span>{w}</span></span>
        ))}
      </p>

      <div className="welcome">
        <p><strong>{hero.lead}</strong> {hero.body}</p>
        <a className="btn btn--solid" href="#upit"><span>{cta}</span></a>
      </div>

      <p className="foot foot--l">{site.city}. {hero.place}. {hero.reply}.</p>
      <p className="foot foot--r">{hero.note}</p>
    </section>
  );
}
