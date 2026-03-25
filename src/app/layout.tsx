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
  metadataBase: new URL("https://centroayre.com"), // Usar el dominio real de producción
  title: {
    default: "Centro AYRE | Desarrollo Infantil, Psicología y Rehabilitación en Quito",
    template: "%s | Centro AYRE",
  },
  description:
    "Centro AYRE en Quito ofrece servicios especializados de estimulación temprana, psicología, fisioterapia, tareas dirigidas e hidroterapia para el bienestar integral de tu familia.",
  keywords: [
    "centro ayre",
    "desarrollo infantil quito",
    "psicología infantil quito",
    "estimulación temprana quito",
    "fisioterapia pediátrica quito",
    "terapia física quito",
    "tareas dirigidas quito",
    "hidroterapia bebes quito",
    "centro de rehabilitación quito",
    "salud integral familiar",
    "psicólogo en quito",
  ],
  authors: [{ name: "Centro AYRE", url: "https://centroayre.com" }],
  creator: "Centro AYRE",
  publisher: "Centro AYRE",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "/",
    siteName: "Centro AYRE",
    title: "Centro AYRE | Desarrollo Infantil y Rehabilitación en Quito",
    description:
      "Acompañamiento profesional y empático para el desarrollo integral. Especialistas en psicología, fisioterapia y estimulación temprana.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Centro AYRE - Instalaciones dedicadas al desarrollo y bienestar integral en Quito",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Centro AYRE | Desarrollo Infantil y Rehabilitación en Quito",
    description: "Especialistas en psicología, estimulación temprana y fisioterapia en Quito.",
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
