import { closing, cta } from '@/data/site';
import { CONTACT } from '@/lib/prefill';
import { Photo } from './Photo';

/** Završni poziv prije podnožja: mali portret, krupan naslov s jednom riječju u kurzivu, jedno dugme. */
export function Closing() {
  return (
    <section className="cl" aria-labelledby="cl-title">
      <span className="cl__me"><Photo src={closing.photo.src} alt={closing.photo.alt} /></span>
      <h2 id="cl-title" className="cl__title">
        <span>{closing.lead}</span>
        <span>{closing.title} <em>{closing.accent}</em>.</span>
      </h2>
      <p className="cl__text">{closing.text}</p>
      <a className="btn btn--invert cl__btn" href={CONTACT}><span>{cta}</span></a>
    </section>
  );
}
