import type { GatewayPagamento } from "./tipos";

/** Gateway de demonstração: não cobra nada e não fala com nenhum serviço externo. */
export const gatewaySimulado: GatewayPagamento = {
  nome: "simulado",
  async cobrar({ pedido, metodo }) {
    await new Promise((r) => setTimeout(r, 900));
    if (metodo === "cartao") return { id: `sim_${pedido}`, situacao: "aprovado" };
    const dias = metodo === "pix" ? 1 : 3;
    return {
      id: `sim_${pedido}`,
      situacao: "aguardando",
      vencimento: new Date(Date.now() + dias * 864e5).toISOString(),
      codigo: `DEMONSTRACAO-NAO-PAGAR-${metodo.toUpperCase()}-${pedido}`,
    };
  },
};
