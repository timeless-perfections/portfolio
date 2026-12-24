import type { Metadata, Viewport } from "next";
import { yazi } from "@/app/fonts";
import { icerik } from "@/lib/icerik";
import "@/app/globals.css";

const t = icerik.tr;

export const metadata: Metadata = {
  metadataBase: new URL("https://hikmetkarsen.com"),
  title: t.baslik,
  description: t.aciklama,
  alternates: { canonical: "/", languages: { tr: "/", en: "/en" } },
  openGraph: { title: t.baslik, description: t.aciklama, url: "/", type: "website", siteName: "Hikmet Karsen" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e4ebec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={yazi}>
      <body>{children}</body>
    </html>
  );
}
