"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CORES, type CorId } from "@/dados/cores";
import { listarProdutos, ordenar } from "@/lib/catalogo";
import { CartaoProduto } from "./cartao-produto";
import { CURVA, Titulo } from "./movimento";

const TONS: CorId[] = ["branco", "off-white", "areia", "avela", "terracota", "marrom", "vinho", "oliva", "copa", "nevoa", "marinho", "cinza", "grafite", "preto"];
const CLAROS = new Set<CorId>(["branco", "off-white", "areia", "avela", "nevoa", "cinza"]);

/** Uma camiseta e uma calça primeiro, depois o que mais houver no tom. */
function pecas(cor: CorId) {
  const l = ordenar(listarProdutos().filter((p) => p.cores.includes(cor)), "vendidos");
  const calca = l.find((p) => p.categoria === "calcas");
  const tops = l.filter((p) => p.categoria === "camisetas");
  return [tops[0], calca, ...tops.slice(1), ...l].filter((p, i, a) => p && a.indexOf(p) === i).slice(0, 4) as typeof l;
}

export function ReguaCores() {
  const [cor, setCor] = useState<CorId>("avela");
  return (
    <div className="pagina">
      <Titulo linhas={["Comece pela cor"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
      <p className="mt-4 max-w-md">Escolha um tom e veja as peças feitas nele.</p>
      <div role="group" aria-label="Cores da coleção" className="mt-10 flex h-40 border border-casca/10 sm:h-56">
        {TONS.map((c) => (
          <button key={c} type="button" aria-pressed={c === cor} aria-label={CORES[c].nome} onClick={() => setCor(c)} style={{ background: CORES[c].hex, flexGrow: c === cor ? 5 : 1 }} className={`relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-700 ease-avelar hover:z-[1] focus-visible:z-[1] ${CLAROS.has(c) ? "text-casca" : "text-osso"}`}>
            <span className={`absolute bottom-3 left-3 whitespace-nowrap font-titulo text-lg transition-opacity duration-500 sm:bottom-4 sm:left-4 sm:text-2xl ${c === cor ? "opacity-100 delay-200" : "opacity-0"}`}>{CORES[c].nome}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={cor} initial="antes" animate="depois" exit={{ opacity: 0, transition: { duration: 0.2 } }} variants={{ antes: {}, depois: { transition: { staggerChildren: 0.07 } } }} className="mt-8 grid min-h-[30rem] grid-cols-2 content-start gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {pecas(cor).map((p) => (
            <motion.div key={p.id} variants={{ antes: { opacity: 0, y: 24 }, depois: { opacity: 1, y: 0, transition: { duration: 0.7, ease: CURVA } } }}><CartaoProduto p={p} cor={cor} /></motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      <Link href={`/colecao/todos?cor=${cor}`} className="sublinhado mt-8 inline-block">Ver tudo em {CORES[cor].nome.toLowerCase()}</Link>
    </div>
  );
}
