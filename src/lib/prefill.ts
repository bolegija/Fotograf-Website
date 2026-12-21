// Forma za upit je na svojoj stranici (/kontakt/). Usluge i Paketi do nje šalju izbor kroz adresu:
// /kontakt/?vrsta=Vjenčanje&izbor=Vjenčanja  ili  /kontakt/?vrsta=Vjenčanje&paket=Vjenčanje&cijena=1.200 KM
export const CONTACT = '/kontakt/';

export type Prefill = { type?: string; label: string; pkg?: string; price?: string };

export function contactHref({ type, label, pkg, price }: Prefill) {
  const q = new URLSearchParams();
  if (type) q.set('vrsta', type);
  if (pkg) { q.set('paket', pkg); if (price) q.set('cijena', price); }
  else q.set('izbor', label);
  return `${CONTACT}?${q.toString()}`;
}

/** Šta je posjetilac izabrao, pročitano iz adrese stranice Kontakt. */
export function readPrefill(search: string) {
  const q = new URLSearchParams(search);
  const type = q.get('vrsta') ?? '';
  const pkg = q.get('paket');
  const price = q.get('cijena');
  if (pkg) return { type, label: `paket ${pkg}${price ? `, ${price}` : ''}`, message: `Zanima me paket ${pkg}${price ? ` (${price})` : ''}.` };
  const label = q.get('izbor');
  return label ? { type, label, message: '' } : null;
}

// Naziv kategorije (množina, kao u heroju i uslugama) u vrstu proslave (jednina, kao u formi i galeriji).
export const TYPE: Record<string, string> = {
  'Vjenčanja': 'Vjenčanje', 'Rođendani': 'Rođendan', 'Krštenja': 'Krštenje',
  'Porodična slavlja': 'Porodično slavlje', 'Punoljetstva': 'Punoljetstvo', 'Portreti': 'Portret',
};
// Sidro prvog rada te vrste u galeriji, npr. „rad-krstenje”.
export const workId = (type: string) =>
  'rad-' + type.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '-');
