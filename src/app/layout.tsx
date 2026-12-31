import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AprovaMil — Seu caminho para a aprovação",
  description: "Plataforma gratuita de estudos para concursos militares brasileiros."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
