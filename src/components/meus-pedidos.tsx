"use client";
import Link from "next/link";
import { reais } from "@/lib/formato";
import { useLoja, usePronto } from "@/store/loja";
import { Seta } from "./icones";

/** INTEGRAÇÃO FUTURA: trocar por pedidos do cliente autenticado. */
export function MeusPedidos() {
  const pronto = usePronto();
  const { pedidos, favoritos } = useLoja();
  if (!pronto) return <div className="h-60 animate-pulse bg-linho" role="status" aria-label="Carregando" />;
  return (
    <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
      <section>
        <h2 className="mb-4 text-2xl">Pedidos</h2>
        {pedidos.length ? (
          <ul className="border-t border-casca/20">{pedidos.map((p) => (
            <li key={p.numero}><Link href={`/pedido/${p.numero}`} className="group flex items-center justify-between gap-4 border-b border-casca/20 py-5"><span><span className="block font-medium">{p.numero}</span>{new Date(p.criadoEm).toLocaleDateString("pt-BR")}, {p.totais.pecas} {p.totais.pecas === 1 ? "peça" : "peças"}</span><span className="flex items-center gap-4 tabular-nums">{reais(p.totais.total)}<Seta className="transition-transform duration-500 ease-avelar group-hover:translate-x-1" /></span></Link></li>
          ))}</ul>
        ) : <div className="space-y-6"><p>Você ainda não fez pedidos.</p><Link href="/colecao/todos" className="botao">Ver as peças</Link></div>}
      </section>
      <section><h2 className="mb-4 text-2xl">Favoritos</h2><p>{favoritos.length ? `${favoritos.length} ${favoritos.length === 1 ? "peça salva" : "peças salvas"}.` : "Nenhuma peça salva."}</p><Link href="/favoritos" className="sublinhado mt-4 inline-block">Abrir favoritos</Link></section>
    </div>
  );
}
