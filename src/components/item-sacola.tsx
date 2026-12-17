"use client";
import Image from "next/image";
import Link from "next/link";
import type { ItemSacola } from "@/lib/preco";
import { foto, nomeCor, precoAtual, produtoPorId } from "@/lib/catalogo";
import { reais } from "@/lib/formato";
import { chave, limite, useLoja } from "@/store/loja";

export function LinhaSacola({ i, aoNavegar, grande = false }: { i: ItemSacola; aoNavegar?: () => void; grande?: boolean }) {
  const mudar = useLoja((s) => s.mudarQuantidade);
  const remover = useLoja((s) => s.remover);
  const p = produtoPorId(i.produtoId);
  if (!p) return null;
  const k = chave(i);
  const max = limite(i);
  const href = `/produto/${p.slug}?cor=${i.cor}`;
  return (
    <div className={`grid gap-4 py-5 ${grande ? "grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr]" : "grid-cols-[6rem_1fr]"}`}>
      <Link href={href} onClick={aoNavegar} className="relative block aspect-[4/5] overflow-hidden bg-linho"><Image src={foto(p, i.cor)} alt={p.nome} fill sizes="9rem" className="object-cover" /></Link>
      <div className="flex min-w-0 flex-col">
        <div className="flex justify-between gap-3">
          <Link href={href} onClick={aoNavegar} className="font-medium leading-snug">{p.nome}</Link>
          <span className="shrink-0 tabular-nums">{reais(precoAtual(p) * i.quantidade)}</span>
        </div>
        <p className="text-[0.95rem] text-casca/75">{nomeCor(i.cor)}, tamanho {i.tamanho}</p>
        {p.precoPromocional && <p className="text-sm text-casca/75">De {reais(p.preco)} por {reais(p.precoPromocional)} cada</p>}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center border border-casca/25" role="group" aria-label={`Quantidade de ${p.nome}`}>
            <button type="button" aria-label="Diminuir" disabled={i.quantidade <= 1} onClick={() => mudar(k, i.quantidade - 1)} className="size-10 disabled:opacity-35">−</button>
            <span className="w-7 text-center tabular-nums" aria-live="polite">{i.quantidade}</span>
            <button type="button" aria-label="Aumentar" disabled={i.quantidade >= max} onClick={() => mudar(k, i.quantidade + 1)} className="size-10 disabled:opacity-35">+</button>
          </div>
          <button type="button" onClick={() => remover(k)} className="py-2 text-[0.95rem] underline underline-offset-4">Remover</button>
        </div>
        {i.quantidade >= max && <p className="mt-1 text-sm text-casca/75">Quantidade máxima disponível.</p>}
      </div>
    </div>
  );
}
