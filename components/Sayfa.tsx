import Link from "next/link";
import type { CSSProperties } from "react";
import { DURAKLAR } from "@/lib/hat";
import { EPOSTA, GITHUB, icerik, type Dil } from "@/lib/icerik";
import Dunya from "./Dunya";
import Resim from "./Resim";
import SonDurak from "./SonDurak";

// Ateş böcekleri: sol %, üst %, gecikme sn, süre sn
const bocekler = [
  [30, 62, 0, 9], [36, 38, 2, 12], [41, 70, 4, 10], [45, 52, 1, 13], [49, 30, 6, 11], [52, 64, 3, 9],
  [76, 40, 5, 14], [82, 66, 2, 10], [88, 48, 7, 12], [93, 60, 1, 11],
];

// Resim ölçüleri: yüklenirken sayfa zıplamasın
const olcu: Record<string, [number, number]> = {
  ozalper: [1378, 704],
  karsen: [1457, 827],
  cezeri: [1389, 770],
  wammtt: [1389, 772],
  mdc: [1376, 540],
};

export default function Sayfa({ dil }: { dil: Dil }) {
  const t = icerik[dil];
  const oteki = dil === "tr" ? "en" : "tr";

  return (
    <>
      <a className="atla" href="#siteler">{t.menu.atla}</a>
      <Dunya
        adlar={t.sahneler.map((s) => s.ad)}
        hat={t.hat}
        balon={t.balon}
        dil={<Link className="dil" href={t.menu.dilHref} hrefLang={oteki} lang={oteki} aria-label={t.menu.dil}>{oteki.toUpperCase()}</Link>}
      >
        {DURAKLAR.map((d, i) => {
          const s = t.sahneler.find((x) => x.id === d.id);
          return (
            <section key={d.id} className={`pano p-${d.id} ton-${d.ton}`} style={{ "--i": i, "--zemin-pano": d.zemin } as CSSProperties} aria-label={s ? s.ad : "Hikmet Karsen"}>
              <div className="resim">
                <Resim ad={d.id === "otel" ? "otel-sonuk" : d.resim} alt={s?.alt} once={i < 2} />
                {d.id === "otel" && [0, 1, 2, 3, 4, 5].map((n) => (
                  <picture key={n}>
                    <img className="isik" src={`/d/isik-${n}.webp`} alt="" loading="lazy" decoding="async" style={{ "--n": n } as CSSProperties} />
                  </picture>
                ))}
                {d.id === "ord" && [2, 3].map((n) => (
                  <picture key={n}>
                    <img className={`tablet tablet-${n}`} src={`/d/kafe-${n}.webp`} alt="" loading="lazy" decoding="async" />
                  </picture>
                ))}
                {d.id === "taksi" && (
                  <div className="kart" aria-hidden>
                    <i />
                    <b>44 Taksi</b>
                    <span>{t.kart.seviye}</span>
                    <span>{t.kart.sehir}</span>
                  </div>
                )}
                {d.id === "taletrails" && bocekler.map(([sol, ust, gec, sure]) => (
                  <i key={sol} className="bocek" style={{ left: `${sol}%`, top: `${ust}%`, animationDelay: `-${gec}s`, animationDuration: `${sure}s` }} />
                ))}
              </div>
              {s ? (
                <div className="metin">
                  <h2>
                    {s.id === "musait" ? (
                      <picture>
                        <img src="/oyun/logo.webp" alt={s.ad} width={900} height={584} decoding="async" />
                      </picture>
                    ) : s.ad}
                  </h2>
                  <p>{s.metin}</p>
                  <p className="durum">{s.durum}</p>
                </div>
              ) : (
                <div className="acilis">
                  <h1>Hikmet Karsen</h1>
                  <Resim ad="sahil-on" className="kale" once />
                  <div>
                    <p>{t.giris}</p>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </Dunya>

      <main id="siteler" className="siteler" aria-labelledby="siteler-ad">
        <div className="siteler-bas">
          <h2 id="siteler-ad">{t.siteler.baslik}</h2>
          <p>{t.siteler.giris}</p>
        </div>
        <ul>
          {t.siteler.liste.map((s) => (
            <li key={s.id} className={`site site-${s.id}`}>
              <a href={s.adres} target="_blank" rel="noopener">
                <picture>
                  <img src={`/site/${s.id}.webp`} alt={s.alt} width={olcu[s.id][0]} height={olcu[s.id][1]} loading="lazy" decoding="async" />
                </picture>
                <div>
                  <h3>{s.ad}</h3>
                  <p>{s.metin}</p>
                  <span className="ac">{t.siteler.ac}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="alt-bilgi">
          <div>
            <h2>{t.hakkinda.baslik}</h2>
            {t.hakkinda.metin.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div>
            <h2>{t.eski.baslik}</h2>
            <ul>
              {t.eski.isimler.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </div>
      </main>

      <SonDurak tabela={t.hat.son}>
        <h2>{t.iletisim.baslik}</h2>
        <div>
          <p>{EPOSTA ? t.iletisim.metin : t.iletisim.gecici}</p>
          {EPOSTA && <a className="eposta" href={`mailto:${EPOSTA}`}>{EPOSTA}</a>}
          <a className={EPOSTA ? "github" : "eposta"} href={GITHUB} target="_blank" rel="me noopener">GitHub</a>
        </div>
      </SonDurak>
    </>
  );
}
