'use client';
import { cta, services } from '@/data/site';
import { prefill, TYPE } from '@/lib/prefill';
import { Arrow } from './Arrow';
import { Photo } from './Photo';


export function Services() {
  return (
    <section className="svc" id="usluge" aria-labelledby="svc-title">
      <div className="head">
        <h2 id="svc-title" className="h2">{services.title}</h2>
        <p className="head__text">{services.text}</p>
      </div>

      <ul className="svc__list">
        {services.items.map((s, i) => (
          <li key={s.name} className="svc__row">
            <a
              href="#upit"
              className="svc__link"
              onClick={() => prefill({ type: TYPE[s.name], label: s.name })}
              aria-label={`${s.name}: ${s.text} Trajanje: ${s.meta}. ${cta}.`}
            >
              <span className="svc__i" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc__name" aria-hidden="true">{s.name}</span>
              <span className="svc__text" aria-hidden="true">{s.text}</span>
              <span className="svc__meta" aria-hidden="true">{s.meta}</span>
              <span className="svc__go" aria-hidden="true" data-label={cta}><Arrow /></span>
              <span className="svc__peek" aria-hidden="true"><Photo src={s.photo.src} alt={s.photo.alt} /></span>
            </a>
          </li>
        ))}
      </ul>

      <div className="svc__outro">
        <p>{services.outro}</p>
        <a className="btn btn--line" href="#upit" onClick={() => prefill({ type: 'Nešto drugo', label: 'Nešto drugo' })}><span>{cta}</span></a>
      </div>
    </section>
  );
}
