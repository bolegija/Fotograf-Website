import { Year } from './Year';
import type { ReactNode } from 'react';
import { footer, nav, site } from '@/data/site';
import { Photo } from './Photo';


function Item({ href, children, ext }: { href: string; children: ReactNode; ext?: boolean }) {
  return (
    <li>
      <a className="ft__item" href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        <span className="ft__box" aria-hidden="true">[<i />]</span>
        <span>{children}</span>
      </a>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      {/* Traka fotografija, blago nakrivljenih, kao otisci položeni na sto. */}
      <ul className="ft__photos" aria-label="Fotografije s proslava">
        {footer.photos.map((p) => (
          <li key={p.alt} className="ft__photo"><Photo src={p.src} alt={p.alt} /></li>
        ))}
      </ul>
      <div className="ft__top">
        <a className="ft__brand" href="/">{site.name}</a>
        <nav className="ft__col ft__col--nav" aria-label="Navigacija u podnožju">
          <ul>{nav.map((n) => <Item key={n.href} href={n.href}>{n.label}</Item>)}</ul>
        </nav>
        <div className="ft__col ft__col--soc">
          <ul>
            <Item href={site.instagram} ext>Instagram</Item>
            <Item href={site.whatsapp} ext>WhatsApp</Item>
            <Item href={`mailto:${site.email}`}>Email</Item>
          </ul>
        </div>
        <div className="ft__col ft__col--legal">
          <ul>{footer.legal.map((l) => <Item key={l.label} href={l.href}>{l.label}</Item>)}</ul>
        </div>
      </div>

      <div className="ft__bottom">
        <ul className="ft__legal">
          <li>© {site.name}, <Year /></li>
          <li>{site.role}</li>
          <li><a className="link ft__up" href="#top">{footer.top}<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 9V1M1.5 4.5 5 1l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.1" /></svg></a></li>
        </ul>
      </div>
    </footer>
  );
}
