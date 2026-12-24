type Ozellik = { ad: string; alt?: string; className?: string; once?: boolean };

/* Sahne görselleri iki boyda hazır: NAME.webp (2400) ve NAME-k.webp (1440). */
export default function Gorsel({ ad, alt = "", className, once }: Ozellik) {
  return (
    <picture>
      <source media="(max-width: 860px)" srcSet={`/s/${ad}-k.webp`} />
      <img
        src={`/s/${ad}.webp`}
        alt={alt}
        width={2400}
        height={1350}
        className={className}
        loading={once ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
