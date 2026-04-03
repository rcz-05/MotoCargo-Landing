import type { Metadata } from "next";
import { Manrope, Playfair_Display, Space_Mono } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "MotoCargo | Reposición urbana para restaurantes en Sevilla",
  description:
    "Logística de última milla y procurement B2B para restaurantes en el casco antiguo de Sevilla. Agilidad eléctrica pura, eficiencia bajo el sol.",
  metadataBase: new URL("https://motocargo-landing.vercel.app"),
  openGraph: {
    title: "MotoCargo",
    description:
      "Reposición urbana silenciosa para restaurantes en Sevilla.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "MotoCargo",
    description: "Logística de última milla para restaurantes en Sevilla."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${playfairDisplay.variable} ${manrope.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
