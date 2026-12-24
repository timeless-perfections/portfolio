type Ozellik = { ad: string; alt?: string; className?: string; once?: boolean };

/* Her resim üç boyda hazır: AD-k (1440), AD-o (1800), AD (2400). Telefona hep küçüğü gider. */
export default function Resim({ ad, alt = "", className, once }: Ozellik) {
  return (
    <picture>
      <source media="(max-width: 860px)" srcSet={`/d/${ad}-k.webp`} />
      <img
        src={`/d/${ad}-o.webp`}
        srcSet={`/d/${ad}-k.webp 1440w, /d/${ad}-o.webp 1800w, /d/${ad}.webp 2400w`}
        sizes="105vw"
        alt={alt}
        className={className}
        loading={once ? "eager" : "lazy"}
        fetchPriority={once ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
