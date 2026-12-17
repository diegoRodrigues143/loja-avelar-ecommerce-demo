"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import type { Produto } from "@/dados/produtos";
import { CORES, type CorId } from "@/dados/cores";
import { ehNovo, foto } from "@/lib/catalogo";
import { Favorito } from "./favorito";
import { Preco } from "./preco";
import { TrocaFoto } from "./foto";

const TAM = "(min-width:1280px) 24vw, (min-width:768px) 33vw, 50vw";

interface Props {
  p: Produto;
  /** cor inicial, por exemplo a do filtro ativo */
  cor?: CorId;
  /** liga a foto à página do produto na transição. Só em telas onde cada produto aparece uma vez. */
  transicao?: boolean;
  sizes?: string;
  proporcao?: string;
  prioridade?: boolean;
}

export function CartaoProduto({ p, cor, transicao = false, sizes = TAM, proporcao = "aspect-[4/5]", prioridade }: Props) {
  const [escolhida, setEscolhida] = useState<CorId | null>(null);
  const atual = escolhida ?? (cor && p.cores.includes(cor) ? cor : p.cores[0]);
  const href = `/produto/${p.slug}${atual === p.cores[0] ? "" : `?cor=${atual}`}`;
  const imagem = <TrocaFoto src={foto(p, atual)} alt={`${p.nome}, ${CORES[atual].nome}`} sizes={sizes} prioridade={prioridade} className="absolute inset-0" />;

  return (
    <article className="group relative">
      <div className={`relative overflow-hidden bg-linho ${proporcao}`}>
        {transicao ? <ViewTransition name={`foto-${p.id}`} share="foto-produto">{imagem}</ViewTransition> : imagem}
        <div className="absolute inset-0 z-[2] hidden transition-[clip-path] duration-700 ease-avelar [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] [@media(hover:hover)]:block">
          <Image src={foto(p, atual, 2)} alt="" fill sizes={sizes} className="object-cover" />
        </div>
        {(p.precoPromocional || ehNovo(p)) && (
          <p className="pointer-events-none absolute left-3 top-3 z-[3] bg-osso px-2.5 py-0.5 text-sm">{p.precoPromocional ? "Oferta" : "Novo"}</p>
        )}
      </div>
      <Favorito id={p.id} nome={p.nome} className="absolute right-1 top-1 z-[4]" />
      <div className="pt-4">
        <h3 className="font-corpo text-base leading-snug">
          <Link href={href} className="after:absolute after:inset-0 after:z-[3]">{p.nome}</Link>
        </h3>
        <Preco p={p} className="text-[0.95rem]" />
      </div>
      <ul className="relative z-[4] mt-1 flex w-fit flex-wrap" aria-label="Cores">
        {p.cores.map((c, i) => (
          <li key={c} className={i > 4 && p.cores.length > 6 && c !== atual ? "max-sm:hidden" : undefined}>
            <button type="button" aria-label={`Ver em ${CORES[c].nome}`} aria-pressed={c === atual} onClick={() => setEscolhida(c)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setEscolhida(c); }} className="grid h-8 w-6 place-items-center">
              <span className={`block size-3.5 rounded-full border border-casca/20 outline-offset-2 transition-[outline-color] duration-300 ${c === atual ? "outline outline-casca" : "outline outline-transparent"}`} style={{ background: CORES[c].hex }} />
            </button>
          </li>
        ))}
        {p.cores.length > 6 && <li className="self-center pl-1 text-sm sm:hidden">+{p.cores.length - 5}</li>}
      </ul>
    </article>
  );
}
