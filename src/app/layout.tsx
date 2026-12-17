import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import { LOJA } from "@/dados/loja";
import { Provedores } from "@/components/hidratar";
import "./globals.css";

const titulo = Marcellus({ variable: "--fonte-titulo", weight: "400", subsets: ["latin"] });
const corpo = Hanken_Grotesk({ variable: "--fonte-corpo", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Avelar: básicos que duram mais que a estação", template: "%s | Avelar" },
  description: LOJA.descricao,
  // loja de demonstração: remova ao lançar
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: "#22302a" };

export default function Raiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${corpo.variable}`} data-scroll-behavior="smooth">
      <body><Provedores>{children}</Provedores></body>
    </html>
  );
}
