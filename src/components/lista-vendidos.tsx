"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Produto } from "@/dados/produtos";
import { foto } from "@/lib/catalogo";
import { TrocaFoto } from "./foto";
import { Item, Sequencia, Titulo } from "./movimento";
import { Preco } from "./preco";

/** Lista editorial: o nome sob o cursor troca a fotografia ao lado. */
export function ListaVendidos({ produtos }: { produtos: Produto[] }) {
  const [i, setI] = useState(0);
  const p = produtos[i];
  return (
    <div className="pagina grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <div>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Titulo linhas={["Mais vendidos"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
          <Link href="/colecao/mais-vendidos" className="sublinhado">Ver todos</Link>
        </div>
        <Sequencia className="border-t border-casca/20">
          {produtos.map((x, j) => (
            <Item key={x.id}>
              <Link href={`/produto/${x.slug}`} onMouseEnter={() => setI(j)} onFocus={() => setI(j)} className="group flex items-center gap-4 border-b border-casca/20 py-4 lg:py-6">
                <span className="relative block aspect-[4/5] w-16 shrink-0 overflow-hidden bg-linho lg:hidden"><Image src={foto(x, x.cores[0])} alt="" fill sizes="4rem" className="object-cover" /></span>
                <span className={`flex-1 font-titulo text-2xl leading-tight transition-[transform,opacity] duration-500 ease-avelar lg:text-[2.6rem] ${j === i ? "lg:translate-x-4" : "lg:opacity-55"}`}>{x.nome}</span>
                <Preco p={x} className="shrink-0 text-right" />
              </Link>
            </Item>
          ))}
        </Sequencia>
      </div>
      <div className="relative hidden lg:block"><TrocaFoto src={foto(p, p.cores[0], 2)} alt={p.nome} sizes="36vw" className="relative aspect-[4/5] w-full" /></div>
    </div>
  );
}
