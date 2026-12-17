import { NextResponse } from "next/server";
import { estoque, produtoPorId } from "@/lib/catalogo";
import { calcularTotais, freteDoPedido, normalizarCupom, parcelas as opcoesParcela } from "@/lib/preco";
import { validarCliente, type ErrosCliente } from "@/lib/validacao";
import { obterGateway } from "@/lib/pagamento";
import type { Pedido, PedidoEnviado } from "@/lib/pedido";

const erro = (mensagem: string, status = 400) => NextResponse.json({ erro: mensagem }, { status });

/**
 * Fecha o pedido. Preços, frete e descontos são recalculados aqui:
 * o navegador só diz o que foi escolhido, nunca quanto custa.
 */
export async function POST(req: Request) {
  let d: PedidoEnviado;
  try {
    d = await req.json();
  } catch {
    return erro("Pedido inválido.");
  }
  if (!Array.isArray(d?.itens) || !d.itens.length || !d.cliente) return erro("Sua sacola está vazia.");
  if (!["pix", "cartao", "boleto"].includes(d.pagamento)) return erro("Escolha a forma de pagamento.");

  for (const i of d.itens) {
    const p = produtoPorId(i?.produtoId);
    const valido = p && (p.cores as string[]).includes(i.cor) && p.tamanhos.includes(i.tamanho) && Number.isInteger(i.quantidade) && i.quantidade > 0;
    if (!valido) return erro("Um item da sacola não existe mais. Remova-o e tente de novo.");
    if (i.quantidade > estoque(p.id, i.cor, i.tamanho)) return erro(`Não há estoque suficiente de ${p.nome}, tamanho ${i.tamanho}.`, 409);
  }

  let invalidos: ErrosCliente;
  try {
    invalidos = validarCliente(d.cliente, d.pagamento === "boleto");
  } catch {
    return erro("Dados de entrega incompletos.");
  }
  const primeiro = Object.values(invalidos)[0];
  if (primeiro) return erro(primeiro);

  const frete = freteDoPedido(d.cliente.cep, d.freteId);
  if (!frete) return erro("Escolha uma opção de entrega.");
  const cupom = d.cupom ? normalizarCupom(d.cupom) : null;
  const totais = calcularTotais(d.itens, { cupom, frete, pagamento: d.pagamento });
  const vezes = d.pagamento === "cartao" ? Math.min(Math.max(1, Math.trunc(d.parcelas) || 1), opcoesParcela(totais.total).length) : 1;

  const numero = `AV${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36).padStart(2, "0")}`.toUpperCase();
  const { cpf, ...cliente } = d.cliente;
  const pagamento = await obterGateway().cobrar({
    pedido: numero,
    valor: totais.total,
    metodo: d.pagamento,
    parcelas: vezes,
    cliente: { nome: cliente.nome, email: cliente.email, cpf: cpf || undefined },
    tokenCartao: d.tokenCartao,
  });
  if (pagamento.situacao === "recusado") return erro("O pagamento não foi aprovado. Tente outra forma.", 402);

  // INTEGRAÇÃO FUTURA: gravar o pedido no banco, baixar o estoque e enviar o e-mail de confirmação.
  const pedido: Pedido = { numero, criadoEm: new Date().toISOString(), itens: d.itens, cupom, cliente, frete, metodo: d.pagamento, parcelas: vezes, totais, pagamento };
  return NextResponse.json(pedido, { status: 201 });
}
