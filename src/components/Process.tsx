'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { workflow } from '@/data/site';
import { Photo } from './Photo';

/** Lijevo stoji naslov i fotografija; desno koraci. Korak se upali kad mu tačka stigne do linije, a linija se puni sa skrolom. */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1); // -1: još nijedan korak nije dosegnut
  const shown = Math.max(active, 0);
  const total = workflow.steps.length;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const dots = Array.from(list.querySelectorAll<HTMLElement>('.how__dot'));

    // Korak postane aktivan tek kad njegova tačka dođe do linije malo ispod sredine ekrana.
    // Linija se puni do te iste visine, pa tačka i linija stignu zajedno.
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = innerHeight * 0.55;
      const r = list.getBoundingClientRect();
      list.style.setProperty('--p', Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(4));
      let a = -1;
      dots.forEach((d, i) => { const b = d.getBoundingClientRect(); if (b.top + b.height / 2 <= line) a = i; });
      setActive(a);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="how" id="kako-radim" aria-labelledby="how-title">
      <div className="how__aside">
        <div className="how__sticky">
          <h2 id="how-title" className="h2">{workflow.title}</h2>
          <p className="head__text how__intro">{workflow.text}</p>

          <div className="how__stage" aria-hidden="true">
            <div className="how__frame">
              {workflow.steps.map((s, i) => (
                <span key={s.title} className={`how__shot${i === shown ? ' is-on' : ''}`}>
                  <Photo src={s.photo.src} alt={s.photo.alt} />
                </span>
              ))}
              <span className="how__vf" />
            </div>
            <p className="how__count">
              <span>Korak {pad(shown + 1)}</span>
              <span className="how__count-of">/ {pad(total)}</span>
            </p>
            <p className="how__now">{workflow.steps[shown].title}</p>
          </div>
        </div>
      </div>

      <ol ref={listRef} className="how__steps" aria-label="Koraci saradnje">
        <span className="how__track" aria-hidden="true"><span className="how__fill" /></span>
        {workflow.steps.map((s, i) => (
          <li
            key={s.title}
            data-i={i}
            className={`how__step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
            style={{ '--i': i } as CSSProperties}
          >
            <span className="how__dot" aria-hidden="true" />
            <span className="how__n" aria-hidden="true">{pad(i + 1)}</span>
            <h3 className="how__title">{s.title}</h3>
            <p className="how__when">{s.when}</p>
            <p className="how__text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
