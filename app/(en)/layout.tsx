import type { Metadata, Viewport } from "next";
import { yazi } from "@/app/fonts";
import { icerik } from "@/lib/icerik";
import "@/app/globals.css";

const t = icerik.en;

export const metadata: Metadata = {
  metadataBase: new URL("https://hikmetkarsen.com"),
  title: t.baslik,
  description: t.aciklama,
  alternates: { canonical: "/en", languages: { tr: "/", en: "/en" } },
  openGraph: { title: t.baslik, description: t.aciklama, url: "/en", type: "website", siteName: "Hikmet Karsen" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e4ebec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={yazi}>
      <body>{children}</body>
    </html>
  );
}
