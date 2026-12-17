import type { ItemSacola, MetodoPagamento, Totais } from "./preco";
import type { DadosCliente } from "./validacao";
import type { OpcaoFrete } from "./frete";
import type { ResultadoPagamento } from "./pagamento/tipos";

export interface PedidoEnviado {
  itens: ItemSacola[];
  cupom: string | null;
  freteId: OpcaoFrete["id"];
  pagamento: MetodoPagamento;
  parcelas: number;
  cliente: DadosCliente;
  tokenCartao?: string;
}
export interface Pedido {
  numero: string;
  criadoEm: string;
  itens: ItemSacola[];
  cupom: string | null;
  cliente: Omit<DadosCliente, "cpf">;
  frete: OpcaoFrete;
  metodo: MetodoPagamento;
  parcelas: number;
  totais: Totais;
  pagamento: ResultadoPagamento;
}
