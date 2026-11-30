import type { Metadata } from "next";
import { cargo, descripcion, nombre, siteUrl } from "@/data/perfil";
import "./globals.css";

const title = `${nombre} | ${cargo}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: `Portafolio de ${nombre}`,
    title,
    description: descripcion,
  },
  twitter: { card: "summary_large_image", title, description: descripcion, images: "/opengraph-image" },
  icons: { icon: "/jh-icon.png", apple: "/jh-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL">
      <body className="bg-slate-950 font-sans text-slate-200 antialiased selection:bg-blue-500/30">{children}</body>
    </html>
  );
}
