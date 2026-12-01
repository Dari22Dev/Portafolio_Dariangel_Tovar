import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dariangel Tovar — Desarrolladora Full Stack & UI/UX",
  description:
    "Portafolio de Dariangel Tovar, estudiante de Licenciatura en Informática enfocada en desarrollo Full Stack y diseño de interfaces ordenadas, confiables y fáciles de usar.",
  keywords: [
    "Dariangel Tovar",
    "Desarrolladora Full Stack",
    "UI/UX",
    "Next.js",
    "React",
    "TypeScript",
    "Portafolio",
  ],
  authors: [{ name: "Dariangel Tovar", url: "https://github.com/Dari22Dev" }],
  openGraph: {
    title: "Dariangel Tovar — Desarrolladora Full Stack & UI/UX",
    description:
      "Proyectos web, stack interactivo y soluciones digitales ordenadas, confiables y fáciles de usar.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dariangel Tovar — Desarrolladora Full Stack",
    description:
      "Portafolio de desarrollo Full Stack y diseño UI/UX de Dariangel Tovar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fffaf6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
