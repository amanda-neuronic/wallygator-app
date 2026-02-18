import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";

// Montserrat - Body/UI text (según manual de marca)
// Pesos: Medium (500) para lectura estándar, SemiBold (600) para énfasis
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Walygator France",
  description: "Experience the thrill of the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Adobe Fonts - Lithos Pro (Brand Display Font) */}
        <link rel="stylesheet" href="https://use.typekit.net/uwx5izk.css" />
      </head>
      <body
        className={`${montserrat.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
