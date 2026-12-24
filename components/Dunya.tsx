"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ADIM, DURAKLAR, MOLA, YOL, YOLCULAR } from "@/lib/hat";

const kis = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const yumusak = (t: number) => t * t * (3 - 2 * t);
const SON = DURAKLAR.length - 1;

type Ozellik = {
  adlar: string[];
  hat: { ad: string; siteler: string; son: string; bas: string; korna: string; duraklar: string; kalk: string };
  balon: string;
  dil: ReactNode;
  children: ReactNode;
};

export default function Dunya({ adlar, hat, balon, dil, children }: Ozellik) {
  const kok = useRef<HTMLDivElement>(null);
  const serit = useRef<HTMLDivElement>(null);
  const ses = useRef<AudioContext | null>(null);
  const [durak, setDurak] = useState(0);
  const [menu, setMenu] = useState(0);
  const [liste, setListe] = useState(false);
  const [dut, setDut] = useState(0);
  const [mola, setMola] = useState(true);

  useEffect(() => {
    const k = kok.current!, s = serit.current!;
    const sayac = Array.from(document.querySelectorAll<HTMLElement>(".capa, #siteler, #iletisim"));
    if (!matchMedia("(scripting: enabled) and (prefers-reduced-motion: no-preference)").matches) {
      // Hareketsiz görünümde panolar alt alta, sadece menüyü güncelle
      const say = () => setMenu(Math.max(0, sayac.filter((e) => e.getBoundingClientRect().top < innerHeight / 2).length - 1));
      addEventListener("scroll", say, { passive: true });
      return () => removeEventListener("scroll", say);
    }
    const agaclar = Array.from(k.querySelectorAll<HTMLElement>("[data-agac]"));
    const panolar = Array.from(k.querySelectorAll<HTMLElement>(".pano")), dolmus = k.querySelector<HTMLElement>(".dolmus")!;
    const bekleyenler = Array.from(k.querySelectorAll<HTMLElement>("[data-sira]"));
    let olcu = 0;
    let kare = 0, konum = -1, once = 0, hiz = 0, son = -1, bekler = true;

    const hedef = () => {
      const u = innerHeight * ADIM;
      const y = kis(-k.getBoundingClientRect().top / u, 0, SON + 0.4);
      const i = Math.floor(y), kal = y - i, m = MOLA / ADIM;
      // Durakta bekle, sonra yumuşak kalkışla bir sonrakine git
      const yol = i >= SON ? 0 : yumusak(kis((kal - m) / (1 - m)));
      return Math.min(SON, i + yol);
    };
    const ciz = () => {
      const h = hedef();
      if (konum < 0) konum = h;
      konum += (h - konum) * 0.16;
      if (Math.abs(h - konum) < 0.0004) konum = h;
      hiz += ((konum - once) * 60 - hiz) * 0.2;
      once = konum;
      const w = s.offsetWidth, vw = k.clientWidth, d = w - vw, adim = w * 0.95;
      // Pano ekrandan genişse yazı ve asıl nesne görünsün diye biraz sağa kay
      const dar = vw <= 860 || vw <= innerHeight;
      const kaylar = DURAKLAR.map((n) =>
        dar ? kis(n.odak * w - vw * 0.62, w * 0.04, w * 0.99 - vw) : d > 0 ? w * 0.04 + Math.max(0, d - w * 0.047) * 0.6 : d * 0.5,
      );
      const i = Math.floor(konum), f = konum - i, j = Math.min(SON, i + 1);
      const x = kis(konum * adim + kaylar[i] * (1 - f) + kaylar[j] * f, 0, SON * adim + w - vw);
      s.style.transform = `translate3d(${-x}px,0,0)`;
      for (const a of agaclar) {
        const yer = (Number(a.dataset.agac) + 1) * adim + w * 0.03 - x - vw / 2;
        a.style.transform = `translate3d(${vw / 2 + yer * 2.4}px,0,0) translateX(-50%)`;
      }
      const g = DURAKLAR[i].gece * (1 - f) + DURAKLAR[j].gece * f;
      if (w !== olcu) {
        olcu = w;
        panolar.forEach((p, n) => p.style.setProperty("--kay", `${Math.round(Math.max(0, kaylar[n]))}px`));
        // Dar ekranda yolcular dolmuşun hemen önünde beklesin
        const on = dar ? dolmus.offsetLeft + dolmus.offsetWidth + 2 : 0;
        bekleyenler.forEach((y) => (y.style.left = dar ? `${Number(y.dataset.durak) * adim + kaylar[Number(y.dataset.durak)] + on + Number(y.dataset.sira) * 30}px` : ""));
      }
      k.style.setProperty("--gece", g.toFixed(3));
      k.style.setProperty("--hiz", kis(Math.abs(hiz) / 1.4).toFixed(3));
      k.style.setProperty("--yat", kis(hiz, -1, 1).toFixed(3));
      const u = innerHeight * ADIM, y = -k.getBoundingClientRect().top / u, t = y - Math.floor(y);
      s.style.setProperty("--d", kis(t / (MOLA / ADIM)).toFixed(3));
      const yakin = Math.round(konum);
      if (yakin !== son) { son = yakin; setDurak(yakin); }
      const orta = innerHeight / 2, ust = (id: string) => document.getElementById(id)!.getBoundingClientRect().top < orta;
      setMenu(ust("iletisim") ? SON + 2 : ust("siteler") ? SON + 1 : yakin);
      const b = Math.abs(konum - yakin) < 0.03;
      if (b !== bekler) { bekler = b; setMola(b); }
      kare = Math.abs(h - konum) > 0.0003 || Math.abs(hiz) > 0.002 ? requestAnimationFrame(ciz) : 0;
    };
    const iste = () => { if (!kare) kare = requestAnimationFrame(ciz); };
    const yukle = () => k.querySelectorAll("img").forEach((r) => (r.loading = "eager"));

    ciz();
    addEventListener("scroll", iste, { passive: true });
    addEventListener("resize", iste);
    if (document.readyState === "complete") yukle(); else addEventListener("load", yukle);
    return () => {
      cancelAnimationFrame(kare);
      removeEventListener("scroll", iste);
      removeEventListener("resize", iste);
      removeEventListener("load", yukle);
    };
  }, []);

  const korna = () => {
    setDut((n) => n + 1);
    try {
      const c = (ses.current ??= new AudioContext());
      c.resume();
      for (const [bas, sure] of [[0, 0.12], [0.17, 0.3]])
        for (const [frekans, guc] of [[415, 0.07], [523, 0.055]]) {
          const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + bas;
          o.type = "square";
          o.frequency.value = frekans;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(guc, t + 0.015);
          g.gain.setValueAtTime(guc, t + sure - 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
          o.connect(g).connect(c.destination);
          o.start(t);
          o.stop(t + sure);
        }
    } catch {
      /* ses yoksa korna sadece sallanır */
    }
  };

  const yolcudaMi = (y: (typeof YOLCULAR)[number]) => (durak > y.bin || (durak === y.bin && !mola)) && !(durak > y.in || (durak === y.in && mola));
  const duraklar = [...DURAKLAR.map((d, i) => ({ id: d.id as string, ad: i ? adlar[i - 1] : hat.bas })), { id: "siteler", ad: hat.siteler }, { id: "iletisim", ad: hat.son }];

  return (
    <>
      <nav className="hat" aria-label={hat.duraklar} style={{ "--n": duraklar.length } as CSSProperties}>
        <ol>
          {duraklar.map((d, i) => (
            <li key={d.id}>
              <a href={`#${d.id}`} aria-current={i === menu ? "true" : undefined}>{d.ad}</a>
            </li>
          ))}
        </ol>
        {dil}
      </nav>

      <div className="dunya" ref={kok} style={{ "--zemin-durak": DURAKLAR[durak].zemin, "--adim": ADIM, "--yol": YOL } as CSSProperties} data-durak={durak}>
        {DURAKLAR.map((d, i) => (
          <span key={d.id} id={d.id} className="capa" style={{ "--i": i } as CSSProperties} />
        ))}
        <div className="ekran">
          <div className="serit" ref={serit}>
            {children}
            {YOLCULAR.map((y) => (
              <div key={y.ad}>
                <Yolcu ad={y.ad} durak={y.bin} yer={y.yer} sira={0} gorunur={durak < y.bin || (durak === y.bin && mola)} />
                {y.in <= SON && <Yolcu ad={y.ad} durak={y.in} yer={y.yer + (y.koltuk === 2 ? 5 : 0)} sira={y.koltuk === 0 && y.in === 3 ? 1 : y.koltuk === 2 ? 1 : 0} gorunur={durak > y.in || (durak === y.in && mola)} />}
              </div>
            ))}
          </div>

          <div className={`dolmus${mola ? "" : " gidiyor"}`}>
            <span className="far" aria-hidden />
            <button type="button" className="govde" onClick={korna} aria-label={hat.korna}>
              <span className="salla" key={dut} data-dut={dut > 0 || undefined}>
                <picture>
                  <img className="kaporta" src="/oyun/dolmus.webp" alt="" width={974} height={614} decoding="async" />
                </picture>
                {YOLCULAR.map((y) => (
                  <picture key={y.ad}>
                    <img className={`koltuk koltuk-${y.koltuk}`} data-icerde={yolcudaMi(y) || undefined} src={`/oyun/${y.ad}.webp`} alt="" decoding="async" />
                  </picture>
                ))}
              </span>
            </button>
            <button type="button" className="tabela" aria-expanded={liste} aria-controls="durak-listesi" onClick={() => setListe((v) => !v)}>
              <span key={durak}>{duraklar[durak].ad}</span>
            </button>
            <span className="balon" data-acik={(durak < 2 && mola) || undefined}>{durak ? balon : hat.kalk}</span>
          </div>

          {liste && (
            <ol id="durak-listesi" className="durak-listesi">
              {duraklar.map((d) => (
                <li key={d.id}>
                  <a href={`#${d.id}`} onClick={() => setListe(false)}>{d.ad}</a>
                </li>
              ))}
            </ol>
          )}

          {["cinar", "palmiye", "cinar", "cam", "ladin", "ladin"].map((a, i) => (
            <picture key={i}>
              <img className="on-agac" data-agac={i} src={`/d/on-${a}.webp`} alt="" loading="lazy" decoding="async" />
            </picture>
          ))}
        </div>
      </div>
    </>
  );
}

function Yolcu({ ad, durak, yer, sira, gorunur }: { ad: string; durak: number; yer: number; sira: number; gorunur: boolean }) {
  return (
    <picture>
      <img
        className={`yolcu yolcu-${ad}`}
        data-gorunur={gorunur || undefined}
        data-durak={durak}
        data-sira={sira}
        src={`/oyun/${ad}.webp`}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ "--i": durak, "--yer": yer } as CSSProperties}
      />
    </picture>
  );
}
