"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Resim from "./Resim";

/* Sayfanın sonu: dolmuş Diyarbakır'a giriyor, durunca herkes iniyor. */
export default function SonDurak({ tabela, children }: { tabela: string; children: ReactNode }) {
  const kok = useRef<HTMLElement>(null);
  const [geldi, setGeldi] = useState(false);

  useEffect(() => {
    const g = new IntersectionObserver(([e]) => e.isIntersecting && setGeldi(true), { threshold: 0.55 });
    g.observe(kok.current!);
    return () => g.disconnect();
  }, []);

  return (
    <footer id="iletisim" className="son" ref={kok} data-geldi={geldi || undefined}>
      <div className="son-resim">
        <Resim ad="son" />
        {["firinci", "kiz", "muzisyen", "turist", "teyze"].map((y, i) => (
          <picture key={y}>
            <img className={`yolcu inen inen-${i} yolcu-${y}`} src={`/oyun/${y}.webp`} alt="" loading="lazy" decoding="async" />
          </picture>
        ))}
        <div className="dolmus" aria-hidden>
          <span className="govde">
            <picture>
              <img className="kaporta" src="/oyun/dolmus.webp" alt="" width={974} height={614} loading="lazy" decoding="async" />
            </picture>
          </span>
          <span className="tabela"><span>{tabela}</span></span>
        </div>
      </div>
      <div className="son-metin">{children}</div>
    </footer>
  );
}
