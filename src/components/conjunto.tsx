"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Produto } from "@/dados/produtos";
import { CORES } from "@/dados/cores";
import { foto, precoAtual } from "@/lib/catalogo";
import { reais } from "@/lib/formato";
import { useInterface, useLoja } from "@/store/loja";
import { Porta, Titulo } from "./movimento";
import { SeletorTamanho } from "./seletor-tamanho";

/** Duas peças que funcionam juntas, adicionadas de uma vez. */
export function Conjunto({ a, b }: { a: Produto; b: Produto }) {
  const [tam, setTam] = useState<Record<string, string | null>>({});
  const [erro, setErro] = useState(false);
  const adicionar = useLoja((s) => s.adicionar);
  const abrir = useInterface((s) => s.abrir);
  const pecas = [a, b];
  const comprar = () => {
    if (pecas.some((p) => !tam[p.id])) return setErro(true);
    adicionar(...pecas.map((p) => ({ produtoId: p.id, cor: p.cores[0], tamanho: tam[p.id]!, quantidade: 1 })));
    abrir("sacola", "conjunto");
  };
  return (
    <section className="mt-28 bg-copa text-osso">
      <div className="pagina grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-24">
        <div className="grid grid-cols-2 items-end gap-3 sm:gap-5">
          {pecas.map((p, i) => <Porta key={p.id} atraso={i * 0.15} className={`aspect-[4/5] ${i ? "mb-10 sm:mb-16" : ""}`}><Image src={foto(p, p.cores[0], i ? 2 : 1)} alt={`${p.nome} em ${CORES[p.cores[0]].nome}`} fill sizes="(min-width:1024px) 27vw, 50vw" className="object-cover" /></Porta>)}
        </div>
        <div>
          <Titulo linhas={["O conjunto pronto"]} className="text-[clamp(2rem,4vw,3.2rem)]" />
          <p className="mt-4 max-w-md">Duas peças pensadas para funcionar juntas. Escolha os tamanhos e leve as duas.</p>
          <div className="mt-8 space-y-6">
            {pecas.map((p) => (
              <div key={p.id}>
                <p className="mb-2 flex justify-between gap-4"><Link href={`/produto/${p.slug}`} className="underline-offset-4 hover:underline">{p.nome}, {CORES[p.cores[0]].nome.toLowerCase()}</Link><span>{reais(precoAtual(p))}</span></p>
                <div className="w-fit max-w-full bg-osso p-2 text-casca"><SeletorTamanho p={p} cor={p.cores[0]} valor={tam[p.id] ?? null} erro={erro && !tam[p.id]} mudar={(t) => { setTam((s) => ({ ...s, [p.id]: t })); setErro(false); }} /></div>
              </div>
            ))}
          </div>
          <button type="button" onClick={comprar} className="botao mt-8 w-full bg-osso! text-casca! before:bg-avela! sm:w-auto">Adicionar as duas, {reais(precoAtual(a) + precoAtual(b))}</button>
          {erro && <p role="alert" className="mt-3">Escolha o tamanho das duas peças.</p>}
        </div>
      </div>
    </section>
  );
}
