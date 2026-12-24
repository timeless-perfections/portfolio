import type { ReactNode } from "react";
import { icerik, type Dil, type SahneId } from "@/lib/icerik";
import Gorsel from "./Gorsel";

const yolcular = ["teyze", "kiz", "turist", "muzisyen"];

// Ateş böceklerinin yerleri: sol %, üst %, gecikme sn, süre sn
const bocekler = [
  [6, 62, 0, 9], [11, 38, 2, 12], [17, 74, 4, 10], [22, 52, 1, 13], [27, 30, 6, 11], [31, 68, 3, 9],
  [36, 46, 5, 14], [41, 80, 2, 10], [45, 58, 7, 12], [49, 34, 1, 11], [86, 42, 4, 13], [93, 66, 0, 10],
];

export default function Sahneler({ dil }: { dil: Dil }) {
  const t = icerik[dil];

  const dekor: Record<SahneId, (alt: string) => ReactNode> = {
    musait: (alt) => (
      <>
        <Gorsel ad="sahil" alt={alt} />
        <div className="bekleyenler" aria-hidden>
          {yolcular.map((y) => (
            <picture key={y}>
              <img src={`/oyun/${y}.webp`} alt="" height={520} loading="lazy" decoding="async" />
            </picture>
          ))}
        </div>
        <div className="dolmus" aria-hidden>
          <span className="balon">{t.balon}</span>
          <picture>
            <img src="/oyun/dolmus.webp" alt="" width={974} height={614} loading="lazy" decoding="async" />
          </picture>
        </div>
      </>
    ),
    ord: (alt) => (
      <>
        <Gorsel ad="kafe" alt={alt} />
        <picture>
          <img className="tablet tablet-urun" src="/s/kafe-2.webp" alt="" loading="lazy" decoding="async" />
        </picture>
        <picture>
          <img className="tablet tablet-sepet" src="/s/kafe-3.webp" alt="" loading="lazy" decoding="async" />
        </picture>
      </>
    ),
    taksi: (alt) => <Gorsel ad="taksi" alt={alt} />,
    otel: (alt) => (
      <>
        <Gorsel ad="otel-sonuk" alt={alt} />
        <Gorsel ad="otel" className="isiklar" />
      </>
    ),
    taletrails: (alt) => (
      <>
        <Gorsel ad="masal" alt={alt} />
        <div aria-hidden>
          {bocekler.map(([sol, ust, gec, sure]) => (
            <i
              key={sol}
              className="bocek"
              style={{ left: `${sol}%`, top: `${ust}%`, animationDelay: `-${gec}s`, animationDuration: `${sure}s` }}
            />
          ))}
        </div>
      </>
    ),
    relief: (alt) => (
      <>
        <Gorsel ad="relief" alt={alt} />
        <div className="gunisigi" aria-hidden />
      </>
    ),
  };

  return t.sahneler.map((s) => (
    <section key={s.id} id={s.id} className={`sahne s-${s.id}`} data-sahne aria-labelledby={`${s.id}-ad`}>
      <div className="yapis">
        <div className="gorsel">
          <div className="kadraj">{dekor[s.id](s.alt)}</div>
        </div>
        <div className="metin">
          <h2 id={`${s.id}-ad`}>
            {s.id === "musait" ? (
              <picture>
                <img src="/oyun/logo.webp" alt={s.ad} width={900} height={584} decoding="async" />
              </picture>
            ) : (
              s.ad
            )}
          </h2>
          <p>{s.metin}</p>
          <p className="durum">{s.durum}</p>
        </div>
        {s.id === "taksi" && (
          <div className="kart-alan" aria-hidden>
            <div className="kart" data-kart>
              <b>44 Taksi</b>
              <span>{t.kart.seviye}</span>
              <span>{t.kart.sehir}</span>
            </div>
          </div>
        )}
        <div className="perde" aria-hidden />
      </div>
    </section>
  ));
}
