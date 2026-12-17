import type { MetodoPagamento } from "@/lib/preco";

export interface SolicitacaoPagamento {
  pedido: string;
  /** Centavos, já calculado no servidor */
  valor: number;
  metodo: MetodoPagamento;
  parcelas: number;
  cliente: { nome: string; email: string; cpf?: string };
  /** Token criado no navegador pelo SDK do gateway. O número do cartão nunca passa pelo nosso servidor. */
  tokenCartao?: string;
}
export interface ResultadoPagamento {
  id: string;
  situacao: "aprovado" | "aguardando" | "recusado";
  codigo?: string;
  vencimento?: string;
}
export interface GatewayPagamento {
  nome: string;
  cobrar(s: SolicitacaoPagamento): Promise<ResultadoPagamento>;
}
