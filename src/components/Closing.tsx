import { closing, cta, site } from '@/data/site';
import { CONTACT } from '@/lib/prefill';

/** Završni poziv prije podnožja: krupan naslov lijevo, tanka linija, pa tekst i dva puta do upita. */
export function Closing() {
  return (
    <section className="cl" aria-labelledby="cl-title">
      <h2 id="cl-title" className="cl__title">
        {closing.title.map((line) => <span key={line}>{line}</span>)}
      </h2>
      <div className="cl__row">
        <p className="cl__text">{closing.text}</p>
        <div className="cl__actions">
          <a className="btn btn--solid" href={CONTACT}><span>{cta}</span></a>
          <a className="btn btn--line" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><span>{closing.whatsapp}</span></a>
        </div>
      </div>
    </section>
  );
}
