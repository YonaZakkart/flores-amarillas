import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/backdrop.css";
import "./styles/garden.css";
import "./styles/chrome.css";
import "./styles/modal.css";
import "./styles/themes.css";

const siteUrl = "https://yonazakkart.github.io/flores-amarillas/";
const description =
  "Un jardín interactivo de flores amarillas: planta flores con un toque, enciende luciérnagas, cambia entre noche y día y comparte una dedicatoria personalizada.";

const displayFont = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const bodyFont = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tus Flores Amarillas 🌻 | Jardín interactivo",
    template: "%s | Flores Amarillas",
  },
  description,
  applicationName: "Flores Amarillas",
  keywords: [
    "flores amarillas",
    "jardín interactivo",
    "girasoles",
    "dedicatoria",
    "regalo",
    "Next.js",
    "animaciones CSS",
  ],
  authors: [{ name: "YonaZakkart", url: "https://github.com/YonaZakkart" }],
  creator: "YonaZakkart",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Flores Amarillas",
    title: "Tus Flores Amarillas 🌻",
    description,
    images: [
      {
        url: "img/og-flores.jpg",
        width: 1200,
        height: 630,
        alt: "Jardín nocturno con girasoles, mariposas y luciérnagas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tus Flores Amarillas 🌻",
    description,
    images: ["img/og-flores.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    title: "Flores Amarillas",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060a14",
  colorScheme: "dark light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Flores Amarillas",
  url: siteUrl,
  description,
  inLanguage: "es",
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  author: {
    "@type": "Person",
    name: "YonaZakkart",
    url: "https://github.com/YonaZakkart",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="night"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
