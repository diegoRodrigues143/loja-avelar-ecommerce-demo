"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { calcularTotais } from "@/lib/preco";
import { chave, useLoja, usePronto } from "@/store/loja";
import { LinhaSacola } from "./item-sacola";
import { CURVA } from "./movimento";
import { CampoCupom, LinhasTotais } from "./resumo";

export function SacolaCompleta() {
  const pronto = usePronto();
  const { itens, cupom } = useLoja();
  if (!pronto) return <div className="h-96 animate-pulse bg-linho" role="status" aria-label="Carregando a sacola" />;
  if (!itens.length) return <div className="space-y-6 py-10"><p>Você ainda não escolheu nenhuma peça.</p><Link href="/colecao/todos" className="botao">Ver as peças</Link></div>;
  return (
    <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
      <ul className="divide-y divide-casca/15 border-y border-casca/15">
        <AnimatePresence initial={false}>
          {itens.map((i) => <motion.li key={chave(i)} layout="position" exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.45, ease: CURVA }}><LinhaSacola i={i} grande /></motion.li>)}
        </AnimatePresence>
      </ul>
      <aside className="space-y-6 self-start lg:sticky lg:top-28" aria-label="Resumo do pedido">
        <h2 className="text-2xl">Resumo do pedido</h2>
        <CampoCupom />
        <LinhasTotais t={calcularTotais(itens, { cupom })} />
        <Link href="/checkout" className="botao w-full">Finalizar compra</Link>
        <Link href="/colecao/todos" className="block text-center underline underline-offset-4">Continuar comprando</Link>
      </aside>
    </div>
  );
}
