import type { Produto } from "./produtos";

export interface Colecao {
  slug: string;
  titulo: string;
  texto: string;
  imagem?: string;
  filtro: (p: Produto) => boolean;
  ordem?: "novidades" | "vendidos";
}

export const COLECOES: Colecao[] = [
  { slug: "todos", titulo: "Todas as peças", texto: "Camisetas e calças lisas que combinam entre si.", filtro: () => true },
  { slug: "camisetas", titulo: "Camisetas", texto: "Lisas, em quatro modelagens e quatorze cores.", imagem: "/ambiente/amb-arara.webp", filtro: (p) => p.categoria === "camisetas" },
  { slug: "calcas", titulo: "Calças", texto: "Jeans, sarja e cargo com linhas limpas.", imagem: "/ambiente/amb-jeans.webp", filtro: (p) => p.categoria === "calcas" },
  { slug: "jeans", titulo: "Jeans", texto: "Denim sem rasgos e sem etiqueta aparente.", filtro: (p) => p.linha === "jeans" },
  { slug: "sarja", titulo: "Sarja", texto: "Chino, pregas e cordão em algodão liso.", filtro: (p) => p.linha === "sarja" },
  { slug: "cargo", titulo: "Cargo", texto: "Utilitárias, com só os bolsos que importam.", filtro: (p) => p.linha === "cargo" },
  { slug: "regular", titulo: "Camisetas Regular", texto: "Corte reto, que acompanha o corpo sem apertar.", filtro: (p) => p.categoria === "camisetas" && p.modelagem === "Regular" },
  { slug: "oversized", titulo: "Camisetas Oversized", texto: "Ombro caído e volume medido.", filtro: (p) => p.categoria === "camisetas" && p.modelagem === "Oversized" },
  { slug: "slim", titulo: "Camisetas Slim", texto: "Finas, lisas e rentes ao corpo.", filtro: (p) => p.categoria === "camisetas" && p.modelagem === "Slim" },
  { slug: "heavy-cotton", titulo: "Heavy cotton", texto: "Malhas de 240 a 300 g/m² que mantêm a forma.", filtro: (p) => p.modelagem === "Heavy cotton" },
  { slug: "novidades", titulo: "Novidades", texto: "As peças que chegaram nos últimos meses.", filtro: (p) => p.lancamento >= "2026-09-01", ordem: "novidades" },
  { slug: "mais-vendidos", titulo: "Mais vendidos", texto: "As peças que mais saem da nossa prateleira.", filtro: (p) => p.vendas >= 700, ordem: "vendidos" },
  { slug: "ofertas", titulo: "Ofertas", texto: "Preços menores em peças da coleção atual.", filtro: (p) => !!p.precoPromocional },
];
