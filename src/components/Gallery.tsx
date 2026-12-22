'use client';
import { useRef, useState, type CSSProperties } from 'react';
import { cta, gallery, site } from '@/data/site';
import { CONTACT, workId } from '@/lib/prefill';
import { Photo } from './Photo';

type Frame = { src: string; alt: string; title: string; type: string; n: number; of: number };

// Svi kadrovi redom: rad sa serijom (cijeli dan jednog vjenčanja) daje više kadrova, ostali po jedan.
const frames: Frame[] = [];
const firstFrame: number[] = [];
for (const w of gallery.items) {
  firstFrame.push(frames.length);
  const list = w.series?.length ? w.series : [{ src: w.src, alt: w.alt }];
  list.forEach((f, k) => frames.push({ ...f, title: w.title, type: w.type, n: k + 1, of: list.length }));
}

// Sidro na prvom radu svake vrste, da kategorije iz heroja vode pravo na fotografije.
const seen = new Set<string>();
const anchors = gallery.items.map((w) => (seen.has(w.type) ? undefined : (seen.add(w.type), workId(w.type))));

/** Radovi: mreža fotografija. Ako je gallery.lightbox uključen, klik otvara fotografiju preko cijelog ekrana (strelice, prevlačenje i Esc). */
export function Gallery() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(0);
  const touch = useRef<number | null>(null);

  const open = (i: number) => { setCur(i); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();
  const step = (d: number) => setCur((c) => (c + d + frames.length) % frames.length);
  const f = frames[cur];

  return (
    <section className="works" id="radovi" aria-labelledby="works-title">
      <div className="head">
        <h2 id="works-title" className="h2">{gallery.title}</h2>
        <p className="head__text">{gallery.text}</p>
        <div className="works__foot">
          <a className="btn btn--line" href={CONTACT}><span>{cta}</span></a>
          <a className="link link--line works__more" href={site.instagram} target="_blank" rel="noopener noreferrer">{gallery.more}</a>
        </div>
      </div>

      <ul className="works__grid">
        {gallery.items.map((w, i) => (
          <li key={w.title} id={anchors[i]} className={`work${w.wide ? ' work--wide' : ''}`} style={{ '--col': w.col } as CSSProperties}>
            {gallery.lightbox ? (
              <button
                type="button"
                className="work__link"
                onClick={() => open(firstFrame[i])}
                aria-label={`${w.title}, ${w.type.toLowerCase()}${w.series ? `, ${w.series.length} fotografija` : ''}. Otvori fotografiju.`}
              >
                <span className="work__frame">
                  <Photo src={w.src} alt={w.alt} />
                  <span className="work__vf" aria-hidden="true" />
                  {w.series && <span className="work__count" aria-hidden="true">{w.series.length} fotografija</span>}
                </span>
                <span className="work__cap" aria-hidden="true">
                  <span className="work__name">{w.title}</span>
                  <span className="work__type">{w.type}</span>
                </span>
              </button>
            ) : (
              /* Bez klika: samo fotografija i potpis. */
              <figure className="work__item">
                <span className="work__frame"><Photo src={w.src} alt={w.alt} /></span>
                <figcaption className="work__cap">
                  <span className="work__name">{w.title}</span>
                  <span className="work__type">{w.type}</span>
                </figcaption>
              </figure>
            )}
          </li>
        ))}
      </ul>


      {gallery.lightbox && <dialog
        ref={dlg}
        className="lb"
        aria-label={`${f.title}, ${f.type.toLowerCase()}`}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        }}
      >
        <figure className="lb__fig">
          <span className="lb__frame"><Photo src={f.src} alt={f.alt} /></span>
          <figcaption className="lb__cap" aria-live="polite">
            <span className="lb__name">{f.title}{f.of > 1 && <span className="lb__part">, {f.alt.charAt(0).toLowerCase() + f.alt.slice(1)}</span>}</span>
            <span className="lb__meta">
              {f.type}
              <span className="tabular">{f.of > 1 ? `${f.n} / ${f.of}` : `${cur + 1} / ${frames.length}`}</span>
            </span>
          </figcaption>
          <a className="lb__cta link link--line" href={CONTACT}>Sviđa vam se? {cta}</a>
        </figure>
        <button type="button" className="lb__btn lb__prev" onClick={() => step(-1)} aria-label="Prethodna fotografija">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
        </button>
        <button type="button" className="lb__btn lb__next" onClick={() => step(1)} aria-label="Sljedeća fotografija">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
        </button>
        <button type="button" className="lb__close" onClick={close} autoFocus>Zatvori</button>
      </dialog>}
    </section>
  );
}
