'use client';
import { useEffect, useState } from 'react';
import { closing, contact, site } from '@/data/site';
import { CONTACT } from '@/lib/prefill';
import { Photo } from './Photo';

/**
 * Završni poziv prije podnožja: fotografija lijevo, desno naslov i mini forma.
 * Forma ne šalje ništa: vodi na /kontakt/ s vrstom i datumom u adresi, a tamo su polja već popunjena.
 */
export function Closing() {
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  return (
    <section className="cl" aria-labelledby="cl-title">
      <span className="cl__photo"><Photo src={closing.photo.src} alt={closing.photo.alt} /></span>

      <div className="cl__body">
        <h2 id="cl-title" className="h2 cl__title">{closing.title.map((l) => <span key={l}>{l}</span>)}</h2>
        <p className="cl__text">{closing.text}</p>

        <form className="cl__form" action={CONTACT} method="get">
          <label className="cl__field">
            <span className="cl__label">Vrsta proslave</span>
            <select name="vrsta" defaultValue="">
              <option value="" disabled>Izaberite</option>
              {contact.types.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="cl__field">
            <span className="cl__label">Datum</span>
            <input name="datum" type="date" min={today} />
          </label>
          <button type="submit" className="btn btn--solid cl__btn"><span>{closing.button}</span></button>
        </form>

        <p className="cl__foot">
          {closing.reply} {closing.whatsapp}{' '}
          <a className="link link--line" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </p>
      </div>
    </section>
  );
}
