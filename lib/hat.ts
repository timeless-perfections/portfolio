import type { SahneId } from "./icerik";

/* Dolmuşun güzergâhı. Resimlerin hepsi aynı yolda çizildi, o yüzden yan yana kesintisiz akıyor.
   gece: gökyüzü ne kadar karanlık (0 gündüz, 1 gece). ton: yazının rengi.
   odak: telefonda ekrana alınacak yer (resmin soldan oranı). */
export const DURAKLAR: { id: SahneId | "kalkis"; resim: string; gece: number; ton: "koyu" | "acik"; zemin: string; odak: number }[] = [
  { id: "kalkis", resim: "sahil", gece: 0, ton: "koyu", zemin: "#f3cf95", odak: 0.62 },
  { id: "musait", resim: "iskele", gece: 0, ton: "koyu", zemin: "#f4dba6", odak: 0.7 },
  { id: "ord", resim: "kafe", gece: 0, ton: "koyu", zemin: "#c3dde6", odak: 0.665 },
  { id: "relief", resim: "relief", gece: 0.12, ton: "koyu", zemin: "#f2bcb0", odak: 0.74 },
  { id: "otel", resim: "otel", gece: 0.7, ton: "acik", zemin: "#1f4654", odak: 0.77 },
  { id: "taksi", resim: "taksi", gece: 0.85, ton: "acik", zemin: "#1f3350", odak: 0.745 },
  { id: "taletrails", resim: "masal", gece: 1, ton: "acik", zemin: "#0f2a39", odak: 0.66 },
];

/* Kim hangi durakta biniyor, nerede iniyor. 7 = son durak. koltuk: dolmuşun kaçıncı camı. */
export const YOLCULAR = [
  { ad: "teyze", bin: 0, in: 3, yer: 40, koltuk: 0 },
  { ad: "muzisyen", bin: 1, in: 4, yer: 40, koltuk: 1 },
  { ad: "turist", bin: 2, in: 4, yer: 41, koltuk: 2 },
  { ad: "kiz", bin: 3, in: 6, yer: 40.5, koltuk: 0 },
  { ad: "firinci", bin: 5, in: 7, yer: 41, koltuk: 1 },
];

export const YOL = 0.85; // iki durak arası, ekran yüksekliği cinsinden
export const MOLA = 0.6; // durakta bekleme
export const ADIM = YOL + MOLA;
