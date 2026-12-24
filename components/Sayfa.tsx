import Link from "next/link";
import { EPOSTA, GITHUB, icerik, type Dil } from "@/lib/icerik";
import Akis from "./Akis";
import Sahneler from "./Sahneler";

const dilimler = [
  ["musait", "sahil"],
  ["ord", "kafe"],
  ["taksi", "taksi"],
  ["taletrails", "masal"],
  ["otel", "otel"],
  ["relief", "relief"],
] as const;

export default function Sayfa({ dil }: { dil: Dil }) {
  const t = icerik[dil];
  const adlar = Object.fromEntries(t.sahneler.map((s) => [s.id, s.ad]));

  return (
    <>
      <a className="atla" href="#projeler">{t.menu.atla}</a>
      <Akis />

      <header className="giris">
        <div className="giris-ic">
          <nav aria-label={dil === "tr" ? "Ana menü" : "Main menu"}>
            <a href="#projeler">{t.menu.isler}</a>
            <a href="#siteler">{t.menu.siteler}</a>
            <a href="#iletisim">{t.menu.iletisim}</a>
            <Link href={t.menu.dilHref} hrefLang={dil === "tr" ? "en" : "tr"} lang={dil === "tr" ? "en" : "tr"}>
              {t.menu.dil}
            </Link>
          </nav>
          <div className="vitrin">
            <ul className="dilimler">
              {dilimler.map(([id, gorsel]) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <picture>
                      <img src={`/s/${gorsel}-d.webp`} alt="" fetchPriority="high" decoding="async" />
                    </picture>
                    <span>{adlar[id]}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="ad">
              <h1>Hikmet Karsen</h1>
              <p>{t.giris}</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div id="projeler">
          <Sahneler dil={dil} />
        </div>

        <section id="siteler" className="siteler" aria-labelledby="siteler-ad">
          <div className="siteler-bas">
            <h2 id="siteler-ad">{t.siteler.baslik}</h2>
            <p>{t.siteler.giris}</p>
          </div>
          <ul>
            {t.siteler.liste.map((s) => (
              <li key={s.id} className={`site site-${s.id}`}>
                <a href={s.adres} target="_blank" rel="noopener">
                  <picture>
                    <img src={`/site/${s.id}.webp`} alt={s.alt} loading="lazy" decoding="async" />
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
              {t.hakkinda.metin.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <h2>{t.eski.baslik}</h2>
              <ul>
                {t.eski.isimler.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="iletisim" className="iletisim">
        <div className="iletisim-metin">
          <h2>{t.iletisim.baslik}</h2>
          <p>{t.iletisim.metin}</p>
          <a className="eposta" href={`mailto:${EPOSTA}`}>{EPOSTA}</a>
          <a className="github" href={GITHUB} target="_blank" rel="me noopener">GitHub</a>
        </div>
        <div className="yol" aria-hidden>
          <picture>
            <img className="son-dolmus" src="/oyun/dolmus.webp" alt="" width={974} height={614} loading="lazy" decoding="async" />
          </picture>
        </div>
      </footer>
    </>
  );
}
