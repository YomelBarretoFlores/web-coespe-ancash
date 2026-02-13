import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: "COESPE Ancash - Colegio de Estadísticos del Perú",
  description: "Sitio oficial del Colegio de Estadísticos del Perú - Consejo Regional Ancash.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${ebGaramond.variable} font-serif antialiased`}>
        {children}
      </body>
    </html>
  );
}
