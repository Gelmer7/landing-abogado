import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Rafael Mendonça | Advogado Criminalista | Defesa Criminal de Excelência",
  description: "Defesa criminal especializada em São Paulo. Mais de 20 anos de experiência em Tribunal do Júri, Habeas Corpus e casos de alta complexidade. Consulta imediata disponível.",
  keywords: "advogado criminal, defesa criminal, tribunal do júri, habeas corpus, São Paulo",
  openGraph: {
    title: "Dr. Rafael Mendonça | Advogado Criminalista",
    description: "Defesa criminal especializada com mais de 20 anos de experiência.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
