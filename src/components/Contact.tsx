'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contact, cta, site } from '@/data/site';
import { readPrefill } from '@/lib/prefill';

type Errors = Partial<Record<'name' | 'email' | 'type', string>>;

/** Forma za upit. Stoji na svojoj stranici (/kontakt/), pa je naslov h1. */
export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  // Izbor iz Usluga ili Paketa stiže kroz adresu stranice; vrsta proslave i poruka se popune zajedno.
  const [picked, setPicked] = useState('');
  useEffect(() => {
    const p = readPrefill(location.search);
    const f = form.current;
    if (!f) return;
    // Iz završnog poziva na početnoj stižu vrsta i datum (?vrsta=…&datum=2027-06-12).
    const q = new URLSearchParams(location.search);
    const dt = q.get('datum');
    if (dt && /^\d{4}-\d{2}-\d{2}$/.test(dt)) (f.elements.namedItem('date') as HTMLInputElement).value = dt;
    const vr = q.get('vrsta');
    if (vr && contact.types.includes(vr)) (f.elements.namedItem('type') as HTMLSelectElement).value = vr;
    if (!p) return;
    (f.elements.namedItem('type') as HTMLSelectElement).value = p.type;
    if (p.message) (f.elements.namedItem('message') as HTMLTextAreaElement).value = p.message;
    setPicked(p.label);
  }, []);

  function clearPick() {
    const f = form.current;
    if (!f) return;
    (f.elements.namedItem('type') as HTMLSelectElement).value = '';
    const ta = f.elements.namedItem('message') as HTMLTextAreaElement;
    if (ta.value.startsWith('Zanima me paket')) ta.value = '';
    setPicked('');
    history.replaceState(null, '', location.pathname); // izbor više ne ostaje u adresi
  }

  // Greška nestane čim se polje ispravi.
  function onInput(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as keyof Errors;
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const next: Errors = {};
    if (!v('name')) next.name = 'Upišite ime i prezime.';
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) next.email = 'Upišite ispravnu email adresu, npr. ime@gmail.com.';
    if (!v('type')) next.type = 'Izaberite vrstu proslave.';
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const date = v('date') ? v('date').split('-').reverse().join('.') + '.' : '';
    const lines = [`Ime i prezime: ${v('name')}`, `Email: ${v('email')}`];
    if (v('phone')) lines.push(`Telefon: ${v('phone')}`);
    lines.push(`Vrsta proslave: ${v('type')}`);
    if (date) lines.push(`Datum: ${date}`);
    if (v('place')) lines.push(`Mjesto: ${v('place')}`);
    if (v('message')) lines.push('', v('message'));
    const d = { subject: `Upit: ${v('type')}${date ? `, ${date}` : ''}`, body: lines.join('\n') };
    setDraft(d);
    setCopied(false);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
  }

  async function copy() {
    if (!draft) return;
    try { await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`); setCopied(true); } catch { setCopied(false); }
  }

  const err = (k: keyof Errors) => errors[k] && <span className="ct__err" id={`${k}-err`}>{errors[k]}</span>;
  const wa = draft ? `${site.whatsapp}?text=${encodeURIComponent(`${draft.subject}\n\n${draft.body}`)}` : site.whatsapp;

  return (
    <section className="ct ct--page" id="kontakt" aria-labelledby="ct-title">
      <div className="ct__info">
        <h1 id="ct-title" className="h2">{contact.title}</h1>
        <p className="head__text">{contact.text}</p>
        <dl className="ct__list">
          <div><dt>WhatsApp</dt><dd><a className="link link--ink" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Pošaljite poruku</a></dd></div>
          <div><dt>Email</dt><dd><a className="link link--ink" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Instagram</dt><dd><a className="link link--ink" href={site.instagram} target="_blank" rel="noopener noreferrer">@{site.instagram.split('/').pop()}</a></dd></div>
        </dl>
        <p className="ct__reply">{contact.reply}</p>
      </div>

      <form ref={form} id="upit" className="ct__form" noValidate onSubmit={onSubmit} onInput={onInput} onChange={onInput}>
        {picked && (
          <p className="ct__picked">
            <span>Izabrano: <strong>{picked}</strong></span>
            <button type="button" onClick={clearPick} aria-label={`Ukloni izbor: ${picked}`}>Ukloni</button>
          </p>
        )}
        <label className="ct__field">
          <span className="ct__label">Ime i prezime *</span>
          <input name="name" required autoComplete="name" placeholder="Npr. Amra Hodžić" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
          {err('name')}
        </label>
        <label className="ct__field">
          <span className="ct__label">Email *</span>
          <input name="email" type="email" required autoComplete="email" placeholder="vas@email.com" inputMode="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
          {err('email')}
        </label>
        <label className="ct__field">
          <span className="ct__label">Vrsta proslave *</span>
          <select name="type" required defaultValue="" aria-invalid={!!errors.type} aria-describedby={errors.type ? 'type-err' : undefined}>
            <option value="" disabled>Izaberite</option>
            {contact.types.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err('type')}
        </label>
        <label className="ct__field">
          <span className="ct__label">Datum</span>
          <input name="date" type="date" min={today} aria-describedby="date-hint" />
          <span className="ct__hint" id="date-hint">{contact.dateHint}</span>
        </label>
        <label className="ct__field">
          <span className="ct__label">Mjesto</span>
          <input name="place" placeholder="Grad ili lokacija" />
        </label>
        <label className="ct__field">
          <span className="ct__label">Telefon</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+387 6x xxx xxx" inputMode="tel" />
        </label>
        <label className="ct__field ct__field--wide">
          <span className="ct__label">Poruka</span>
          <textarea name="message" rows={4} placeholder="Broj gostiju, satnica, šta vam je važno…" />
        </label>

        <div className="ct__send">
          <button type="submit" className="btn btn--solid ct__btn"><span>{cta}</span></button>
          {!draft && <p className="ct__note">{contact.note} {contact.required}</p>}
        </div>

        <div className="ct__done" role="status" aria-live="polite">
          {draft && (
            <>
              <p>{contact.sent}</p>
              <div className="ct__alt">
                <a className="btn btn--line" href={wa} target="_blank" rel="noopener noreferrer"><span>Pošalji na WhatsApp</span></a>
                <button type="button" className="btn btn--line" onClick={copy}><span>{copied ? 'Upit je kopiran' : 'Kopiraj upit'}</span></button>
              </div>
            </>
          )}
        </div>
      </form>
    </section>
  );
}
