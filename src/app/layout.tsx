import type { Metadata } from "next";
import localFont from "next/font/local";
import { BASE_PATH, withBasePath } from "@/lib/paths";
import "./globals.css";

const cinzel = localFont({
  src: "../fonts/cinzel-latin.woff2",
  variable: "--font-cinzel",
  weight: "400 900",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const SITE_TITLE = "STARS — Celestial Codex";
const SITE_DESCRIPTION =
  "Naskah kuno dan kronik dua alam: dari kubah sihir bersepuh emas hingga bumi fana yang membisu.";

export const metadata: Metadata = {
  metadataBase: new URL(
    BASE_PATH ? "https://ryuuzev.github.io" : "https://stars-codex.local"
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: withBasePath("/images/hero-firmament.webp"),
        width: 1200,
        height: 630,
        alt: "STARS — Celestial Codex",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cinzel.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-bg text-ivory font-sans antialiased selection:bg-gold/25 selection:text-ivory overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-gold focus:border focus:border-gold"
        >
          Lewati ke Konten Utama
        </a>
        {children}
      </body>
    </html>
  );
}
