'use client';
import { cta, packages } from '@/data/site';
import { prefill } from '@/lib/prefill';

export function Packages() {
  return (
    <section className="pkg" id="paketi" aria-labelledby="pkg-title">
      <div className="head">
        <h2 id="pkg-title" className="h2">{packages.title}</h2>
        <p className="head__text">{packages.text}</p>
      </div>

      <ul className="pkg__grid">
        {packages.items.map((p) => (
          <li key={p.name} className={`pkg__col${p.featured ? ' pkg__col--featured' : ''}`}>
            <p className="pkg__top">{p.featured ? 'Najčešće biran' : '\u00a0'}</p>
            <h3 className="pkg__name">{p.name}</h3>
            <p className="pkg__for">{p.for}</p>
            <p className="pkg__price">{p.price}</p>
            <ul className="pkg__list">
              {p.includes.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <a
              className={`btn ${p.featured ? 'btn--invert' : 'btn--line'} pkg__btn`}
              href="#upit"
              aria-label={`${cta}: paket ${p.name}`}
              onClick={() => prefill({
                type: p.name.startsWith('Vjenčanje') ? 'Vjenčanje' : '',
                message: `Zanima me paket ${p.name} (${p.price}).`,
                label: `paket ${p.name}, ${p.price}`,
              })}
            >
              <span>{cta}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="pkg__note">{packages.note}</p>
    </section>
  );
}
