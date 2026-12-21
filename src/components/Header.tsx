'use client';
import { useEffect, useState } from 'react';
import { CONTACT } from '@/lib/prefill';
import { cta, hero, nav, site } from '@/data/site';

/**
 * Zaglavlje. Na vrhu stoji preko heroja; poslije prvog ekrana sakrije se dok skrolaš nadolje,
 * a vrati se kao tanka traka čim kreneš nagore, da meni i „Pošalji upit” budu uvijek blizu.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const [mode, setMode] = useState<'top' | 'shown' | 'hidden'>('top');

  // Meni na telefonu: zaključa ostatak stranice (fokus i čitač ekrana ostaju u meniju).
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    document.querySelectorAll('main, footer').forEach((el) => el.toggleAttribute('inert', open));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  // Traka: skrivena dok se skrola nadolje, vidljiva pri skrolanju nagore.
  useEffect(() => {
    let last = scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = scrollY;
      // Na telefonu traka postane fiksna čim se krene skrolati i više ne nestaje.
      if (y < (matchMedia('(max-width: 767px)').matches ? 8 : innerHeight * 0.6)) setMode('top');
      else if (y > last + 4) setMode('hidden');
      else if (y < last - 4) setMode('shown');
      last = y;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Meni prati sekciju koja je na sredini ekrana.
  useEffect(() => {
    // Na stranici Kontakt je označen Kontakt; na početnoj prati sekciju koja je na sredini ekrana.
    if (location.pathname.startsWith('/kontakt')) { setCurrent('/kontakt/'); return; }
    const els = nav.map((n) => document.getElementById(n.href.split('#')[1] ?? '')).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const id = '/#' + e.target.id;
        if (e.isIntersecting) setCurrent(id);
        else setCurrent((c) => (c === id ? '' : c));
      }),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const top = document.getElementById('top');
    const ioTop = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCurrent(''); }, { rootMargin: '-50% 0px -50% 0px' });
    if (top) ioTop.observe(top);
    return () => { io.disconnect(); ioTop.disconnect(); };
  }, []);

  return (
    <>
    {open && <button type="button" className="menu__scrim" aria-label="Zatvori meni" tabIndex={-1} onClick={() => setOpen(false)} />}
    <header className={`hdr hdr--${open ? 'shown' : mode}${open ? ' is-open' : ''}`}>
      <nav className="hdr__nav" aria-label="Glavna navigacija">
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <a className="link" href={n.href} aria-current={current === n.href ? 'location' : undefined}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="hdr__role" href="/">
        <span className="hdr__name">{site.name}</span>
        <span className="hdr__job">{site.role}</span>
      </a>
      <a className="pill" href={CONTACT}><span>{cta}</span></a>

      <button className="hdr__toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Zatvori' : 'Meni'}
      </button>
      <div id="menu" className="menu" hidden={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.href}><a href={n.href} onClick={() => setOpen(false)}>{n.label}</a></li>
          ))}
        </ul>
        <div className="menu__foot">
          <a className="btn btn--solid" href={CONTACT} onClick={() => setOpen(false)}>{cta}</a>
          <p>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </p>
          <span className="menu__time">{hero.reply}</span>
        </div>
      </div>
    </header>
    </>
  );
}
