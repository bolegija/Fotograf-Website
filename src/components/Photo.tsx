/* eslint-disable @next/next/no-img-element */
type Props = { src?: string; alt: string; className?: string; eager?: boolean };

/** A photograph, or a quiet grey frame until the real photo is added in src/data/site.ts. */
export function Photo({ src, alt, className = '', eager }: Props) {
  if (src) {
    return <img className={`photo ${className}`} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  }
  return (
    <span className={`photo photo--empty ${className}`} role="img" aria-label={`Mjesto za fotografiju: ${alt}`}>
      <span className="photo__label" aria-hidden="true">Fotografija</span>
    </span>
  );
}
