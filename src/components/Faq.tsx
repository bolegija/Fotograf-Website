import { cta, faq } from '@/data/site';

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
            <summary className="faq__q">
              <span>{it.q}</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="faq__a">{it.a}</p>
          </details>
        ))}
      </div>

      {/* Dugme ide poslije pitanja (redoslijed tabulatora), a na računaru stoji ispod uvoda. */}
      <a className="btn btn--line faq__btn" href="#upit"><span>{cta}</span></a>
    </section>
  );
}
