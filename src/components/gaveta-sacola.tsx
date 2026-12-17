"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { REGRAS } from "@/dados/loja";
import { calcularTotais } from "@/lib/preco";
import { reais } from "@/lib/formato";
import { chave, useInterface, useLoja } from "@/store/loja";
import { Gaveta } from "./gaveta";
import { Certo, Fechar } from "./icones";
import { LinhaSacola } from "./item-sacola";
import { Simbolo } from "./logo";
import { CURVA } from "./movimento";

export function GavetaSacola() {
  const { painel, fechar, ultimo } = useInterface();
  const { itens, cupom } = useLoja();
  const t = calcularTotais(itens, { cupom });
  const base = t.subtotal - t.cupom;
  const falta = REGRAS.freteGratisAcimaDe - base;

  return (
    <Gaveta aberta={painel === "sacola"} fechar={fechar} tipo="gaveta direita" rotulo="Sacola">
      <div className="flex h-full flex-col">
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-casca/15 px-6">
          <h2 className="text-2xl">Sua sacola</h2>
          <button type="button" onClick={fechar} aria-label="Fechar sacola" className="-mr-2 grid size-11 place-items-center"><Fechar /></button>
        </div>
        <AnimatePresence>
          {ultimo && painel === "sacola" && itens.length > 0 && (
            <motion.p role="status" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.5, ease: CURVA, delay: 0.25 }} className="shrink-0 overflow-hidden bg-copa text-osso">
              <span className="flex items-center gap-2 px-6 py-3"><Certo /> Adicionado à sacola</span>
            </motion.p>
          )}
        </AnimatePresence>
        {itens.length === 0 ? (
          <div className="grid flex-1 place-content-center justify-items-center gap-5 px-8 text-center">
            <Simbolo className="w-16 text-avela-escura" />
            <p>Sua sacola está vazia.</p>
            <Link href="/colecao/todos" onClick={fechar} className="botao">Ver as peças</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <div className="pt-5 text-[0.95rem]">
                <p>{falta > 0 ? <>Faltam {reais(falta)} para o frete econômico grátis.</> : "Você tem frete econômico grátis."}</p>
                <div className="mt-2 h-1 bg-linho"><motion.div className="h-full origin-left bg-avela" initial={false} animate={{ scaleX: Math.min(1, base / REGRAS.freteGratisAcimaDe) }} transition={{ duration: 0.9, ease: CURVA }} /></div>
              </div>
              <ul className="divide-y divide-casca/15">
                <AnimatePresence initial={false}>
                  {itens.map((i) => (
                    <motion.li key={chave(i)} layout="position" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ duration: 0.5, ease: CURVA }}>
                      <LinhaSacola i={i} aoNavegar={fechar} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
            <div className="shrink-0 space-y-3 border-t border-casca/15 px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between"><span>Subtotal</span><span className="font-titulo text-2xl tabular-nums">{reais(base)}</span></div>
              <Link href="/checkout" onClick={fechar} className="botao w-full">Finalizar compra</Link>
              <Link href="/sacola" onClick={fechar} className="block py-2 text-center underline underline-offset-4">Ver sacola completa</Link>
            </div>
          </>
        )}
      </div>
    </Gaveta>
  );
}
