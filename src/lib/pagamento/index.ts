/**
 * INTEGRAÇÃO DE PAGAMENTO: este é o único lugar a mudar no servidor.
 *
 * 1. Crie mercado-pago.ts ou stripe.ts nesta pasta, implementando GatewayPagamento.
 * 2. Guarde as chaves em variáveis de ambiente do servidor (nunca com NEXT_PUBLIC_).
 * 3. Em components/checkout.tsx, troque os campos do cartão pelos do SDK do gateway
 *    e envie só o token em `tokenCartao`.
 * 4. Crie app/api/pagamentos/webhook/route.ts para confirmar Pix e boleto pagos.
 * 5. Devolva o gateway novo na função abaixo.
 */
import type { GatewayPagamento } from "./tipos";
import { gatewaySimulado } from "./simulado";

export const obterGateway = (): GatewayPagamento => gatewaySimulado;
