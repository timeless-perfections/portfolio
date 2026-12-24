"use client";

import { useEffect } from "react";

/* Kaydırmayı ölçüp sahnelere iki sayı yazar:
   --p  sahne ekranda dururken 0'dan 1'e gider
   --k  üstüne sonraki sahne gelirken 0'dan 1'e gider */
export default function Akis() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sahneler = Array.from(document.querySelectorAll<HTMLElement>("[data-sahne]"));
    const kart = document.querySelector<HTMLElement>("[data-kart]");
    let bekleyen = 0;

    const olc = () => {
      bekleyen = 0;
      const ekran = innerHeight;
      for (const s of sahneler) {
        const k = s.getBoundingClientRect();
        if (k.top > ekran || k.bottom < 0) continue;
        const sure = Math.max(1, k.height - 2 * ekran);
        const p = Math.min(1, Math.max(0, -k.top / sure));
        const ort = Math.min(1, Math.max(0, 1 - (k.bottom - ekran) / ekran));
        s.style.setProperty("--p", p.toFixed(4));
        s.style.setProperty("--k", ort.toFixed(4));
      }
    };
    const iste = () => {
      if (!bekleyen) bekleyen = requestAnimationFrame(olc);
    };
    const egil = (e: PointerEvent) => {
      if (!kart || e.pointerType !== "mouse") return;
      const k = kart.getBoundingClientRect();
      if (k.bottom < 0 || k.top > innerHeight) return;
      kart.style.setProperty("--x", ((e.clientX - k.left - k.width / 2) / innerWidth).toFixed(3));
      kart.style.setProperty("--y", ((e.clientY - k.top - k.height / 2) / innerHeight).toFixed(3));
    };

    olc();
    addEventListener("scroll", iste, { passive: true });
    addEventListener("resize", iste);
    addEventListener("pointermove", egil, { passive: true });
    return () => {
      cancelAnimationFrame(bekleyen);
      removeEventListener("scroll", iste);
      removeEventListener("resize", iste);
      removeEventListener("pointermove", egil);
    };
  }, []);

  return null;
}
