// Dugmad u Uslugama i Paketima popunjavaju formu: vrsta proslave i, za pakete, poruka.
// type: vrsta proslave ('' = posjetilac bira sam); message: poruka (izostavljena = obriše poruku iz paketa); label: šta se prikaže iznad forme.
export type Prefill = { type?: string; message?: string; label: string };
export const PREFILL_EVENT = 'upit:prefill';
export function prefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
}

// Naziv kategorije (množina, kao u heroju i uslugama) u vrstu proslave (jednina, kao u formi i galeriji).
export const TYPE: Record<string, string> = {
  'Vjenčanja': 'Vjenčanje', 'Rođendani': 'Rođendan', 'Krštenja': 'Krštenje',
  'Porodična slavlja': 'Porodično slavlje', 'Punoljetstva': 'Punoljetstvo', 'Portreti': 'Portret',
};
// Sidro prvog rada te vrste u galeriji, npr. „rad-krstenje”.
export const workId = (type: string) =>
  'rad-' + type.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '-');
