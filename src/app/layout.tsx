import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/providers/Preloader";

// Display geométrica de alto impacto — palabra gigante ESTADO (spec Kafoska).
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["600", "800"],
  display: "swap",
});

const SITE_URL = "https://www.estadofit.pe";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Estado Fit — Cafetería Fitness | Postres sin culpa",
    template: "%s · Estado Fit",
  },
  description:
    "Postres fit horneados cada mañana: cuchareables proteicos, cheesecakes, bowls y tortas sin azúcar refinada. La cafetería fitness donde el antojo y la disciplina se sientan en la misma mesa.",
  keywords: [
    "Estado Fit",
    "cafetería fitness",
    "postres fit",
    "postres saludables",
    "postres proteicos",
    "cuchareables",
    "cheesecake fit",
    "sin azúcar",
  ],
  authors: [{ name: "Estado Fit" }],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: "Estado Fit",
    title: "Estado Fit — Cafetería Fitness",
    description:
      "Postres fit horneados cada mañana: sin azúcar refinada, altos en proteína y con todo el sabor.",
  },
  icons: { icon: "favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#152615",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${sora.variable} antialiased`}>
      <head>
        {/* Switzer (body) no está en Google Fonts — se sirve desde Fontshare */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=switzer@300,400,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-cream antialiased">
        {process.env.NEXT_PUBLIC_NO_PRELOAD ? null : <Preloader />}
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
