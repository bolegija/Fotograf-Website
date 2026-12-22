import { closing, cta } from '@/data/site';
import { CONTACT } from '@/lib/prefill';
import { Photo } from './Photo';

/** Završni poziv: naslov lijevo, rečenica i glavno dugme desno, ispod široka fotografija preko cijelog kontejnera. */
export function Closing() {
  return (
    <section className="cl" aria-labelledby="cl-title">
      <div className="cl__head">
        <h2 id="cl-title" className="h2 cl__title">{closing.title}</h2>
        <div className="cl__act">
          <p className="cl__text">{closing.text}</p>
          <a className="btn btn--invert" href={CONTACT}><span>{cta}</span></a>
        </div>
      </div>
      <span className="cl__photo"><Photo src={closing.photo.src} alt={closing.photo.alt} /></span>
    </section>
  );
}
