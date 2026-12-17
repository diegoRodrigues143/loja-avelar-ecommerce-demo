/** Informações institucionais. Tudo fictício: troque aqui e o site inteiro acompanha. */
export const LOJA = {
  nome: "Avelar",
  descricao: "Roupas básicas de alto padrão: camisetas lisas, jeans, sarja e cargo em cores discretas.",
  email: "atendimento@avelar.example",
  telefone: "(11) 5555-0142",
  whatsapp: "(11) 95555-0142",
  horario: "Segunda a sexta, das 9h às 18h",
  endereco: ["Rua das Aveleiras, 120, conjunto 4", "São Paulo, SP, 01000-000"],
  razao: "Avelar Vestuário Ltda. (empresa fictícia)",
  redes: [
    { nome: "Instagram", usuario: "@avelar.exemplo" },
    { nome: "Pinterest", usuario: "avelar.exemplo" },
    { nome: "YouTube", usuario: "Avelar Exemplo" },
  ],
} as const;

/** Regras comerciais. Valores em centavos. */
export const REGRAS = {
  freteGratisAcimaDe: 39900,
  descontoPix: 0.05,
  parcelasMax: 6,
  parcelaMinima: 4000,
  maxPorItem: 10,
} as const;

type Cupom = { tipo: "percentual"; valor: number; descricao: string } | { tipo: "frete"; descricao: string };
export const CUPONS: Record<string, Cupom> = {
  BEMVINDO10: { tipo: "percentual", valor: 0.1, descricao: "10% na primeira compra" },
  FRETEAVELAR: { tipo: "frete", descricao: "Frete econômico grátis" },
};
