"use client";
import type { Produto } from "@/dados/produtos";
import { estoque } from "@/lib/catalogo";

export function SeletorTamanho({ p, cor, valor, mudar, erro }: { p: Produto; cor: string; valor: string | null; mudar: (t: string) => void; erro?: boolean }) {
  return (
    <div role="radiogroup" aria-label={`Tamanho de ${p.nome}`} className="flex flex-wrap gap-2">
      {p.tamanhos.map((t) => {
        const ha = estoque(p.id, cor, t) > 0;
        return (
          <button key={t} type="button" role="radio" aria-checked={valor === t} disabled={!ha} aria-label={ha ? t : `${t}, esgotado`} onClick={() => mudar(t)} className={`relative h-12 min-w-[3.4rem] overflow-hidden border px-3 transition-colors duration-300 ${valor === t ? "border-casca bg-casca text-osso" : erro ? "border-erro" : "border-casca/25 hover:border-casca"} disabled:border-casca/15 disabled:text-casca/45`}>
            {t}
            {!ha && <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top_right,transparent_calc(50%-0.5px),rgb(43_32_25/0.3)_50%,transparent_calc(50%+0.5px))]" />}
          </button>
        );
      })}
    </div>
  );
}
