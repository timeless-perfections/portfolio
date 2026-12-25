"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DURAKLAR, YOLCULAR } from "@/lib/hat";

const kis = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Durakta yavaşlar ama hiç donmaz: kaydırdıkça ekranda hep bir şey hareket eder
const yol = (t: number) => 0.3 * t + 0.7 * t * t * t * (t * (6 * t - 15) + 10);
const SON = DURAKLAR.length - 1;

type Ozellik = {
  adlar: string[];
  hat: { menu: string; projeler: string; siteler: string; iletisim: string; son: string; bas: string; korna: string; duraklar: string; kalk: string };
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
    if (!matchMedia("(scripting: enabled) and (prefers-reduced-motion: no-preference)").matches) {
      // Hareketsiz görünümde panolar alt alta, sadece menüyü güncelle
      const say = () => setMenu(["siteler", "iletisim"].filter((n) => document.getElementById(n)!.getBoundingClientRect().top < innerHeight / 2).length);
      addEventListener("scroll", say, { passive: true });
      return () => removeEventListener("scroll", say);
    }
    const bul = <E extends HTMLElement>(q: string) => k.querySelector<E>(q)!;
    const agaclar = Array.from(k.querySelectorAll<HTMLElement>("[data-agac]"));
    const panolar = Array.from(k.querySelectorAll<HTMLElement>(".pano"));
    const bekleyenler = Array.from(k.querySelectorAll<HTMLElement>("[data-sira]"));
    const dolmus = bul(".dolmus"), govde = bul(".govde"), gece = bul(".gece"), far = bul(".far"), parilti = bul(".kart i");

    const capalar = Array.from(k.querySelectorAll<HTMLElement>(".capa"));
    // Dokunmatikte sayfa her durakta durur; duraktaki gösteri kaydırmayla değil süreyle ilerler
    const dokunmatik = matchMedia("(hover: none) and (pointer: coarse)").matches;
    let varis = 0;

    // Ölçüler sadece boyut değişince alınır; kaydırırken sayfa hiç ölçülmez
    let w = 0, vw = 0, vh = 0, aralik = 1, ust = 0, adim = 0, kaylar: number[] = [], siteler = 0, iletisim = 0;
    const olc = () => {
      vw = k.clientWidth;
      vh = innerHeight;
      // Durak arası CSS'ten okunur: innerHeight telefonda adres çubuğu gizlenince değişir ve duraklar kayar
      aralik = capalar[1].offsetTop - capalar[0].offsetTop;
      w = s.offsetWidth;
      adim = w * 0.95;
      const sayfa = (e: Element) => e.getBoundingClientRect().top + scrollY;
      // Dünya sayfada menünün altında başlar: menü payı düşülmezse duraklar biraz erken biter
      ust = sayfa(k) - parseFloat(getComputedStyle(bul(".ekran")).top);
      siteler = sayfa(document.getElementById("siteler")!);
      iletisim = sayfa(document.getElementById("iletisim")!);
      const d = w - vw, dar = vw <= 860 || vw <= vh;
      kaylar = DURAKLAR.map((n) =>
        dar ? kis(n.odak * w - vw * 0.62, w * 0.04, w * 0.99 - vw) : d > 0 ? w * 0.04 + Math.max(0, d - w * 0.047) * 0.6 : w * 0.03,
      );
      // Dar ekranda yolcular dolmuşun hemen önünde beklesin
      const on = dolmus.offsetLeft + dolmus.offsetWidth + 2;
      panolar.forEach((p, n) => p.style.setProperty("--kay", `${Math.round(Math.max(0, kaylar[n]))}px`));
      bekleyenler.forEach((y) => {
        const n = Number(y.dataset.durak);
        y.style.left = dar ? `${n * adim + kaylar[n] + on + Number(y.dataset.sira) * 30}px` : "";
      });
    };

    let kare = 0, konum = -1, onceki = 0, zaman = 0, son = -1, bekler = true, sonMenu = -1, sonIsik = -1, sonEkran = -1, sonGece = -1;
    const ciz = (simdi: number) => {
      const dt = Math.min(50, zaman ? simdi - zaman : 16);
      zaman = simdi;
      const ham = kis((scrollY - ust) / aralik, 0, SON), n = Math.min(SON, Math.floor(ham));
      const h = Math.min(SON, n + yol(ham - n));
      if (konum < 0) konum = onceki = h;
      konum += (h - konum) * (1 - Math.exp(-dt / 65));
      if (Math.abs(h - konum) < 0.0004) konum = h;
      const hiz = ((konum - onceki) * 1000) / dt;
      onceki = konum;

      const i = Math.floor(konum), f = konum - i, j = Math.min(SON, i + 1);
      const x = kis(konum * adim + kaylar[i] * (1 - f) + kaylar[j] * f, 0, SON * adim + w - vw);
      s.style.transform = `translate3d(${-x}px,0,0)`;
      for (const a of agaclar) {
        const yer = ((Number(a.dataset.agac) + 1) * adim + w * 0.03 - x - vw / 2) * 2.4;
        const icerde = Math.abs(yer) < vw * 0.5 + vh;
        a.style.visibility = icerde ? "visible" : "hidden";
        if (icerde) a.style.transform = `translate3d(${vw / 2 + yer}px,0,0) translateX(-50%)`;
      }
      govde.style.transform = `rotate(${(kis(hiz, -1, 1) * -1.3).toFixed(2)}deg)`;
      const g = Math.round((DURAKLAR[i].gece * (1 - f) + DURAKLAR[j].gece * f) * 50) / 50;
      if (g !== sonGece) {
        sonGece = g;
        gece.style.opacity = String(g);
        far.style.opacity = String(g * 0.75);
      }

      const yakin = Math.round(konum);
      if (yakin !== son) {
        son = yakin;
        varis = simdi;
        setDurak(yakin);
      }
      const b = Math.abs(konum - yakin) < 0.13;
      if (b !== bekler) { bekler = b; setMola(b); }
      const gosteri = dokunmatik && (yakin === 2 || yakin === 4 || yakin === 5);
      const evre = dokunmatik ? kis((simdi - varis - 500) / 3200) : kis((ham - yakin + 0.12) / 0.45);
      const isik = yakin < 4 ? 0 : yakin > 4 ? 6 : Math.round(evre * 6);
      if (isik !== sonIsik) { sonIsik = isik; panolar[4].dataset.isik = String(isik); }
      const ekran = yakin === 2 ? (evre > 0.72 ? 2 : evre > 0.42 ? 1 : 0) : 0;
      if (ekran !== sonEkran) { sonEkran = ekran; panolar[2].dataset.ekran = String(ekran); }
      if (yakin === 5) parilti.style.transform = `translate3d(${(evre * 2 - 1) * 70}%,0,0)`;
      const m = scrollY > iletisim - vh / 2 ? 2 : scrollY > siteler - vh / 2 ? 1 : 0;
      if (m !== sonMenu) { sonMenu = m; setMenu(m); }

      if (konum !== h || Math.abs(hiz) > 0.002 || (gosteri && evre < 1)) kare = requestAnimationFrame(ciz);
      else { kare = 0; zaman = 0; }
    };
    const iste = () => { if (!kare) kare = requestAnimationFrame(ciz); };
    // Kısa fiske de sonraki durağa götürür; tarayıcı tek başına bırakınca eski durağa geri dönüyordu
    let parmakY = 0, kalkan = -1;
    const bas = (e: TouchEvent) => {
      const d = (scrollY - ust) / aralik;
      kalkan = e.touches.length === 1 && d > -0.5 && Math.abs(d - Math.round(d)) < 0.2 ? Math.round(d) : -1;
      parmakY = e.touches[0].clientY;
    };
    const birak = (e: TouchEvent) => {
      const cekme = parmakY - e.changedTouches[0].clientY;
      const hedef = kalkan + Math.sign(cekme);
      if (kalkan < 0 || kalkan > SON || hedef < 0 || hedef > SON || Math.abs(cekme) < 24 || Math.abs(cekme) > aralik) return;
      scrollTo({ top: capalar[hedef].getBoundingClientRect().top + scrollY, behavior: "smooth" });
    };
    const yukle = () => k.querySelectorAll("img").forEach((r) => (r.loading = "eager"));
    const boy = new ResizeObserver(() => { olc(); iste(); });

    olc();
    boy.observe(document.body);
    iste();
    addEventListener("scroll", iste, { passive: true });
    addEventListener("resize", olc);
    if (dokunmatik) {
      addEventListener("touchstart", bas, { passive: true });
      addEventListener("touchend", birak, { passive: true });
    }
    if (document.readyState === "complete") yukle(); else addEventListener("load", yukle);
    return () => {
      cancelAnimationFrame(kare);
      boy.disconnect();
      removeEventListener("scroll", iste);
      removeEventListener("resize", olc);
      removeEventListener("load", yukle);
      removeEventListener("touchstart", bas);
      removeEventListener("touchend", birak);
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
      <nav className="ust" aria-label={hat.menu}>
        <a className="ust-ev" href="#kalkis" aria-label="Hikmet Karsen">
          <picture>
            <img src="/dolmus-ikon.svg" alt="" width={38} height={38} />
          </picture>
        </a>
        <a href="#musait" aria-current={menu === 0 ? "true" : undefined}>{hat.projeler}</a>
        <a href="#siteler" aria-current={menu === 1 ? "true" : undefined}>{hat.siteler}</a>
        <a className="ust-iletisim" href="#iletisim">{hat.iletisim}</a>
        {dil}
      </nav>

      <div className="dunya" ref={kok} style={{ "--zemin-durak": DURAKLAR[durak].zemin } as CSSProperties} data-durak={durak}>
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
                <picture>
                  <img className="kaporta gece" src="/oyun/dolmus-gece.webp" alt="" width={974} height={614} decoding="async" />
                </picture>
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
        style={{ "--i": durak, "--yer": yer, "--isik": 1 - 0.28 * DURAKLAR[durak].gece } as CSSProperties}
      />
    </picture>
  );
}
