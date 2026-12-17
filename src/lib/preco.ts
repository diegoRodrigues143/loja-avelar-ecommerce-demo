import { CUPONS, REGRAS } from "@/dados/loja";
import { precoAtual, produtoPorId } from "./catalogo";
import { calcularFrete, type OpcaoFrete } from "./frete";

export interface ItemSacola {
  produtoId: string;
  cor: string;
  tamanho: string;
  quantidade: number;
}
export type MetodoPagamento = "pix" | "cartao" | "boleto";

export interface Totais {
  pecas: number;
  cheio: number;
  promocao: number;
  subtotal: number;
  cupom: number;
  /** null enquanto não há CEP */
  frete: number | null;
  pix: number;
  total: number;
}

/** Única conta de preços da loja, usada nas telas e no servidor. Tudo em centavos. */
export function calcularTotais(itens: ItemSacola[], op: { cupom?: string | null; frete?: OpcaoFrete | null; pagamento?: MetodoPagamento } = {}): Totais {
  let pecas = 0, cheio = 0, subtotal = 0;
  for (const i of itens) {
    const p = produtoPorId(i.produtoId);
    if (!p) continue;
    pecas += i.quantidade;
    cheio += p.preco * i.quantidade;
    subtotal += precoAtual(p) * i.quantidade;
  }
  const c = op.cupom ? CUPONS[op.cupom] : undefined;
  const cupom = c?.tipo === "percentual" ? Math.round(subtotal * c.valor) : 0;
  const aposCupom = subtotal - cupom;
  const frete = op.frete ? valorFrete(op.frete, aposCupom, op.cupom) : null;
  const pix = op.pagamento === "pix" ? Math.round(aposCupom * REGRAS.descontoPix) : 0;
  return { pecas, cheio, promocao: cheio - subtotal, subtotal, cupom, frete, pix, total: aposCupom - pix + (frete ?? 0) };
}

/** Frete econômico é grátis acima do mínimo ou com cupom de frete. */
export function valorFrete(f: OpcaoFrete, aposCupom: number, cupom?: string | null) {
  const gratis = f.id === "economica" && (aposCupom >= REGRAS.freteGratisAcimaDe || (!!cupom && CUPONS[cupom]?.tipo === "frete"));
  return gratis ? 0 : f.valor;
}

export const freteDoPedido = (cep: string, id: string) => calcularFrete(cep).find((f) => f.id === id) ?? null;

export function parcelas(total: number) {
  const max = Math.max(1, Math.min(REGRAS.parcelasMax, Math.floor(total / REGRAS.parcelaMinima)));
  return Array.from({ length: max }, (_, i) => ({ vezes: i + 1, valor: Math.ceil(total / (i + 1)) }));
}

export function normalizarCupom(s: string) {
  const c = s.trim().toUpperCase();
  return Object.hasOwn(CUPONS, c) ? c : null;
}
