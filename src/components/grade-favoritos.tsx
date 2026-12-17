"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { produtoPorId } from "@/lib/catalogo";
import { useLoja, usePronto } from "@/store/loja";
import { CartaoProduto } from "./cartao-produto";
import { CURVA } from "./movimento";

export function GradeFavoritos() {
  const pronto = usePronto();
  const ids = useLoja((s) => s.favoritos);
  if (!pronto) return <div className="h-96 animate-pulse bg-linho" role="status" aria-label="Carregando os favoritos" />;
  if (!ids.length) return <div className="space-y-6"><p>Toque no coração de uma peça para guardá-la aqui. A lista fica salva neste navegador.</p><Link href="/colecao/todos" className="botao">Ver as peças</Link></div>;
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {ids.map((id) => { const p = produtoPorId(id); return p && <motion.div key={id} layout="position" exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: CURVA }}><CartaoProduto p={p} transicao /></motion.div>; })}
      </AnimatePresence>
    </div>
  );
}
