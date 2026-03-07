import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/animations";
import { Toaster } from "sonner";
import "./globals.css";

// ─── Fuentes Google ──────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// ─── Metadatos base del sitio ────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://ayre.com"), // TODO: Reemplazar con el dominio oficial
  title: {
    default: "Centro AYRE — Bienestar y Salud Integral",
    template: "%s | Centro AYRE",
  },
  description:
    "Centro AYRE es un espacio dedicado a tu bienestar. Ofrecemos programas de nutrición, terapia física y salud integral enfocados en resultados duraderos y prevención.",
  keywords: [
    "centro ayre",
    "bienestar",
    "salud integral",
    "nutrición",
    "terapia física",
    "medicina preventiva",
    "programas de salud"
  ],
  authors: [{ name: "Centro AYRE", url: "https://ayre.com" }],
  creator: "Centro AYRE",
  publisher: "Centro AYRE",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "Centro AYRE",
    title: "Centro AYRE — Bienestar y Salud Integral",
    description:
      "Descubre nuestros programas de bienestar, nutrición y terapia física. Tu salud en manos de los mejores profesionales.",
    images: [
      {
        url: "/images/og-image.jpg", // TODO: Asegurarse de tener esta imagen en public/images/
        width: 1200,
        height: 630,
        alt: "Centro AYRE - Instalaciones y personal de salud",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Centro AYRE — Bienestar y Salud Integral",
    description: "Espacio dedicado a tu bienestar, nutrición y salud integral.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ─── Layout raíz ────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased font-body bg-background text-foreground">
        <Navbar />
        {/* El Header ahora es fixed global, cada página maneja su propio padding superior para que los fondos llenen todo */}
        <div className="min-h-screen">
          <PageTransition>
            {children}
          </PageTransition>
        </div>
        <Footer />
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
