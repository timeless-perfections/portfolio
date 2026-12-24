import localFont from "next/font/local";

// Mona Sans (SIL OFL). Türkçe harfler latin-ext dosyasında olduğu için iki parça hâlinde yükleniyor.
const latin = localFont({
  src: "./mona-sans-latin-wdth-normal.woff2",
  weight: "200 900",
  variable: "--mona",
  display: "swap",
  declarations: [
    { prop: "font-stretch", value: "75% 125%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

const latinExt = localFont({
  src: "./mona-sans-latin-ext-wdth-normal.woff2",
  weight: "200 900",
  variable: "--mona-ext",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "75% 125%" },
    {
      prop: "unicode-range",
      value:
        "U+0100-0130,U+0132-0151,U+0154-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C0",
    },
  ],
});

export const yazi = `${latin.variable} ${latinExt.variable}`;
