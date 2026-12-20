import { band } from '@/data/site';
import { Photo } from './Photo';

/** Jedna fotografija preko cijele širine ekrana: predah između teksta, mjesto gdje fotografija vodi. */
export function Band() {
  return (
    <figure className="band" aria-label="Fotografija">
      <Photo src={band.src} alt={band.alt} />
    </figure>
  );
}
