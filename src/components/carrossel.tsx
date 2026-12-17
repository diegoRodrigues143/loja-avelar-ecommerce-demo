"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Produto } from "@/dados/produtos";
import { CartaoProduto } from "./cartao-produto";
import { Seta } from "./icones";
import { Item, Sequencia, Titulo } from "./movimento";

export function Carrossel({ titulo, texto, href, rotuloLink, produtos }: { titulo: string; texto: string; href: string; rotuloLink: string; produtos: Produto[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ inicio: true, fim: false, razao: 0 });
  const medir = () => {
    const t = trilho.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setPos({ inicio: t.scrollLeft < 8, fim: t.scrollLeft > max - 8, razao: max > 0 ? t.scrollLeft / max : 0 });
  };
  const mover = (d: number) => trilho.current?.scrollBy({ left: d * trilho.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <>
      <div className="pagina mb-10 grid items-end gap-4 md:grid-cols-2">
        <Titulo linhas={[titulo]} className="text-[clamp(2.6rem,6vw,5.4rem)]" />
        <div className="flex items-end justify-between gap-6 md:justify-end">
          <p className="max-w-[15rem]">{texto}</p>
          <div className="flex">
            <button type="button" aria-label="Anteriores" disabled={pos.inicio} onClick={() => mover(-1)} className="grid size-12 place-items-center border border-casca/25 transition-opacity disabled:opacity-35"><Seta className="rotate-180" /></button>
            <button type="button" aria-label="Próximas" disabled={pos.fim} onClick={() => mover(1)} className="-ml-px grid size-12 place-items-center border border-casca/25 transition-opacity disabled:opacity-35"><Seta /></button>
          </div>
        </div>
      </div>
      <div ref={trilho} onScroll={medir} tabIndex={0} role="region" aria-label={titulo} className="sem-barra snap-x snap-mandatory overflow-x-auto scroll-px-[clamp(1rem,4vw,3.5rem)]">
        <Sequencia className="flex w-max gap-3 px-[clamp(1rem,4vw,3.5rem)] sm:gap-5">
          {produtos.map((p) => <Item key={p.id} className="w-[64vw] max-w-[22rem] snap-start sm:w-[38vw] lg:w-[25vw]"><CartaoProduto p={p} sizes="(min-width:1024px) 25vw, 64vw" /></Item>)}
        </Sequencia>
      </div>
      <div className="pagina mt-8 flex items-center gap-8">
        <div className="h-px flex-1 bg-casca/15"><div className="h-px w-1/4 bg-casca" style={{ transform: `translateX(${pos.razao * 300}%)` }} /></div>
        <Link href={href} className="sublinhado">{rotuloLink}</Link>
      </div>
    </>
  );
}
