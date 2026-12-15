import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeasonalTheme from "@/components/SeasonalTheme";
import { getThemes } from "@/lib/data";
import { siteUrl } from "@/lib/format";
import { pickActive } from "@/lib/themes";

const inter = localFont({
  src: [
    { path: "./fonts/Inter-Regular.otf", weight: "400" },
    { path: "./fonts/Inter-Medium.otf", weight: "500" },
    { path: "./fonts/Inter-SemiBold.otf", weight: "600" },
    { path: "./fonts/Inter-Bold.otf", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const lora = localFont({
  src: "./fonts/Lora-Variable.ttf",
  weight: "400 700",
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Chef Gonçalves | Restaurante em Casa", template: "%s | Chef Gonçalves" },
  description:
    "Pratos de restaurante na tua cozinha: receitas, técnicas e empratamento do Chef Gonçalves, com vídeo passo a passo.",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Chef Gonçalves | Restaurante em Casa",
    images: [{ url: "/og.png", width: 2560, height: 1440 }],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const themes = await getThemes();
  const initial = pickActive(themes);
  return (
    <html lang="pt-PT" className={`${inter.variable} ${lora.variable}`} data-theme={initial?.theme}>
      <body>
        <SeasonalTheme themes={themes} initial={initial} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}
