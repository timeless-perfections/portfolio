type Ozellik = { ad: string; alt?: string; className?: string; once?: boolean };

/* Her resim iki boyda hazır: AD.webp (2400) ve AD-k.webp (1440). */
export default function Resim({ ad, alt = "", className, once }: Ozellik) {
  return (
    <picture>
      <source media="(max-width: 860px)" srcSet={`/d/${ad}-k.webp`} />
      <img src={`/d/${ad}.webp`} alt={alt} className={className} loading={once ? "eager" : "lazy"} fetchPriority={once ? "high" : undefined} decoding="async" />
    </picture>
  );
}
