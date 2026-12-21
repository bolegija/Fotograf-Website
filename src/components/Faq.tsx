'use client';
import type { MouseEvent } from 'react';
import { CONTACT } from '@/lib/prefill';
import { cta, faq } from '@/data/site';

const DURATION = 300;
const EASE = 'ease-in-out';

/**
 * Pitanje se otvara i zatvara glatko (visina, 0.3 s ease-in-out) u svakom pregledniku,
 * i na iPhoneu i iPadu, gdje CSS animacija za <details> još ne radi.
 */
function toggle(e: MouseEvent<HTMLElement>) {
  const d = e.currentTarget.parentElement as HTMLDetailsElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // obično otvaranje, bez animacije
  e.preventDefault();
  d.getAnimations().forEach((a) => a.cancel());
  const summary = d.querySelector('summary') as HTMLElement;
  const closed = summary.offsetHeight + 1; // +1 za donju liniju
  const from = d.offsetHeight;
  if (!d.open) {
    d.open = true;
    const to = d.scrollHeight + 1;
    d.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASE });
  } else {
    const a = d.animate({ height: [`${from}px`, `${closed}px`] }, { duration: DURATION, easing: EASE });
    d.classList.add('is-closing');
    a.onfinish = () => { d.open = false; d.classList.remove('is-closing'); };
  }
}

export function Faq() {
  return (
    <section className="faq" id="pitanja" aria-labelledby="faq-title">
      <div className="faq__head">
        <h2 id="faq-title" className="h2">{faq.title}</h2>
        <p className="head__text">{faq.text}</p>
      </div>

      <div className="faq__list">
        {faq.items.map((it) => (
          <details key={it.q} className="faq__item">
            <summary className="faq__q" onClick={toggle}>
              <span>{it.q}</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="faq__a">{it.a}</p>
          </details>
        ))}
      </div>

      {/* Dugme ide poslije pitanja (redoslijed tabulatora), a na računaru stoji ispod uvoda. */}
      <a className="btn btn--line faq__btn" href={CONTACT}><span>{cta}</span></a>
    </section>
  );
}
