"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { foto, nomeCor, produtoPorId } from "@/lib/catalogo";
import { reais } from "@/lib/formato";
import { chave, useLoja, usePronto } from "@/store/loja";
import { CURVA, Titulo } from "./movimento";
import { LinhasTotais } from "./resumo";

const METODOS = { pix: "Pix", cartao: "Cartão de crédito", boleto: "Boleto bancário" };

export function Confirmacao({ numero }: { numero: string }) {
  const pronto = usePronto();
  const p = useLoja((s) => s.pedidos.find((x) => x.numero === numero));
  const [copia, setCopia] = useState("");
  if (!pronto) return <div className="h-96 animate-pulse bg-linho" role="status" aria-label="Carregando o pedido" />;
  if (!p) return <div className="space-y-6 py-10"><h1 className="text-4xl">Pedido não encontrado</h1><p>Os pedidos desta demonstração ficam salvos só no navegador em que foram feitos.</p><Link href="/conta" className="botao">Ver meus pedidos</Link></div>;

  const copiar = async () => {
    try { await navigator.clipboard.writeText(p.pagamento.codigo!); setCopia("Código copiado"); } catch { setCopia("Selecione o código e copie"); }
    setTimeout(() => setCopia(""), 2500);
  };
  return (
    <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
      <div>
        <svg viewBox="0 0 120 120" className="mb-8 w-20 text-avela-escura" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
          {["M60 108C28 96 18 68 26 44C40 34 80 34 94 44C102 68 92 96 60 108Z", "M26 44C36 22 84 22 94 44M60 26V12", "M42 70L56 84L80 56"].map((c, i) => <motion.path key={c} d={c} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.2 + i * 0.5, ease: CURVA }} />)}
        </svg>
        <Titulo como="h1" aoCarregar linhas={["Pedido recebido,", `obrigado, ${p.cliente.nome.trim().split(/\s+/)[0]}`]} className="text-[clamp(2.2rem,5vw,4rem)]" />
        <p className="mt-5 text-lg">Número <b className="font-medium">{p.numero}</b>. Esta é uma simulação: nada foi cobrado e nenhum e-mail foi enviado.</p>
        {p.pagamento.codigo && (
          <section className="mt-8 bg-linho p-6">
            <h2 className="text-2xl">{p.metodo === "pix" ? "Pague com Pix" : "Pague o boleto"}</h2>
            <p className="mt-2">Valor de {reais(p.totais.total)}, até {new Date(p.pagamento.vencimento!).toLocaleDateString("pt-BR")}. Na loja real, o código do banco aparece aqui.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row"><code className="flex min-h-13 min-w-0 flex-1 items-center break-all border border-casca/25 bg-white px-4 py-2 text-sm">{p.pagamento.codigo}</code><button type="button" onClick={() => void copiar()} className="botao" aria-live="polite">{copia || "Copiar código"}</button></div>
          </section>
        )}
        <dl className="mt-10 grid gap-8 sm:grid-cols-2">
          <div><dt className="font-titulo text-xl">Entrega</dt><dd className="mt-2">{p.cliente.nome}<br />{p.cliente.rua}, {p.cliente.numero}{p.cliente.complemento && `, ${p.cliente.complemento}`}<br />{p.cliente.bairro}, {p.cliente.cidade}, {p.cliente.uf}<br />CEP {p.cliente.cep}<br />{p.frete.nome}, {p.frete.prazo}</dd></div>
          <div><dt className="font-titulo text-xl">Pagamento</dt><dd className="mt-2">{METODOS[p.metodo]}{p.metodo === "cartao" && `, ${p.parcelas}x`}<br />{p.pagamento.situacao === "aprovado" ? "Aprovado (simulação)" : "Aguardando pagamento"}</dd></div>
        </dl>
        <Link href="/colecao/todos" className="sublinhado mt-12 inline-block">Continuar comprando</Link>
      </div>
      <aside className="self-start bg-linho/50 p-6 sm:p-8" aria-label="Itens do pedido">
        <ul className="mb-8 space-y-4">
          {p.itens.map((i) => { const x = produtoPorId(i.produtoId); return x && <li key={chave(i)} className="grid grid-cols-[4.5rem_1fr] items-center gap-4"><span className="relative block aspect-[4/5] overflow-hidden bg-linho"><Image src={foto(x, i.cor)} alt="" fill sizes="5rem" className="object-cover" /></span><span><span className="block font-medium">{x.nome}</span>{nomeCor(i.cor)}, {i.tamanho}, {i.quantidade} un.</span></li>; })}
        </ul>
        <LinhasTotais t={p.totais} />
      </aside>
    </div>
  );
}
