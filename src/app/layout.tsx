import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// `||` y no `??`: en un build de Docker la variable puede llegar como cadena
// VACÍA (no `undefined`) si el build-arg no se pasa, y `new URL("")` lanza
// `TypeError: Invalid URL`, que rompe el build entero.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Don Rosendo Wines — Vinos auténticos del pie de los Andes",
    template: "%s | Don Rosendo Wines",
  },
  description:
    "Vinos auténticos de Don Rosendo, elaborados en Cruz de Piedra, Maipú, Mendoza, al pie de la Cordillera de los Andes. Comprá online directo de la bodega.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
