"use client";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Produto } from "@/dados/produtos";
import { CORES, type CorId } from "@/dados/cores";
import { ORDENS, ordenar, precoAtual, type Ordem } from "@/lib/catalogo";
import { CartaoProduto } from "./cartao-produto";
import { Gaveta } from "./gaveta";
import { Ajustes, Fechar } from "./icones";
import { CURVA } from "./movimento";

const FAIXAS: Record<string, { nome: string; de: number; ate: number }> = {
  "ate-180": { nome: "Até R$ 180", de: 0, ate: 18000 },
  "180-260": { nome: "R$ 180 a R$ 260", de: 18001, ate: 26000 },
  "260-350": { nome: "R$ 260 a R$ 350", de: 26001, ate: 35000 },
  "acima-350": { nome: "Acima de R$ 350", de: 35001, ate: Infinity },
};
const LINHAS = { camisetas: "Camisetas", jeans: "Jeans", sarja: "Sarja", cargo: "Cargo" } as const;
const GRUPOS = ["linha", "modelagem", "cor", "tamanho", "preco"] as const;
type Grupo = (typeof GRUPOS)[number];
type Filtros = Record<Grupo, string[]>;

const passa = (p: Produto, f: Filtros, exceto?: Grupo) =>
  GRUPOS.every((g) => {
    if (g === exceto || !f[g].length) return true;
    switch (g) {
      case "linha": return f.linha.includes(p.linha);
      case "modelagem": return f.modelagem.includes(p.modelagem);
      case "cor": return p.cores.some((c) => f.cor.includes(c));
      case "tamanho": return p.tamanhos.some((t) => f.tamanho.includes(t));
      case "preco": return f.preco.some((k) => FAIXAS[k] && precoAtual(p) >= FAIXAS[k].de && precoAtual(p) <= FAIXAS[k].ate);
    }
  });

const nomeDe = (g: Grupo, v: string) =>
  g === "linha" ? LINHAS[v as keyof typeof LINHAS] ?? v : g === "cor" ? CORES[v as CorId]?.nome ?? v : g === "preco" ? FAIXAS[v]?.nome ?? v : g === "tamanho" ? `Tamanho ${v}` : v;

/** Grade de produtos com filtros e ordenação guardados na URL, para poder compartilhar e voltar. */
export function Vitrine({ produtos, ordemInicial = "relevancia" }: { produtos: Produto[]; ordemInicial?: Ordem }) {
  const params = useSearchParams();
  const [gaveta, setGaveta] = useState(false);
  const chaveUrl = params.toString();

  const f = useMemo(() => {
    const q = new URLSearchParams(chaveUrl);
    return Object.fromEntries(GRUPOS.map((g) => [g, q.get(g)?.split(",").filter(Boolean) ?? []])) as Filtros;
  }, [chaveUrl]);
  const pedida = params.get("ordem") ?? "";
  const ordem: Ordem = Object.hasOwn(ORDENS, pedida) ? (pedida as Ordem) : ordemInicial;
  const lista = useMemo(() => ordenar(produtos.filter((p) => passa(p, f)), ordem), [produtos, f, ordem]);

  const gravar = (muda: (q: URLSearchParams) => void) => {
    const q = new URLSearchParams(window.location.search);
    muda(q);
    const s = q.toString().replaceAll("%2C", ",");
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  };
  const alternar = (g: Grupo, v: string) => gravar((q) => {
    const novo = f[g].includes(v) ? f[g].filter((x) => x !== v) : [...f[g], v];
    if (novo.length) q.set(g, novo.join(","));
    else q.delete(g);
  });
  const limpar = () => gravar((q) => GRUPOS.forEach((g) => q.delete(g)));

  // quantas peças cada opção traria, respeitando os outros filtros
  const conta = (g: Grupo, v: string) => produtos.filter((p) => passa(p, f, g) && passa(p, { linha: [], modelagem: [], cor: [], tamanho: [], preco: [], [g]: [v] })).length;
  const unicos = <T extends string>(l: T[]) => [...new Set(l)];
  const opcoes: [Grupo, string, string[]][] = [
    ["linha", "Categoria", unicos(produtos.map((p) => p.linha as string))],
    ["modelagem", "Modelagem", unicos(produtos.map((p) => p.modelagem as string))],
    ["cor", "Cor", Object.keys(CORES).filter((c) => produtos.some((p) => (p.cores as string[]).includes(c)))],
    ["tamanho", "Tamanho", unicos(produtos.flatMap((p) => p.tamanhos))],
    ["preco", "Preço", Object.keys(FAIXAS).filter((k) => produtos.some((p) => precoAtual(p) >= FAIXAS[k].de && precoAtual(p) <= FAIXAS[k].ate))],
  ];
  const ativos = GRUPOS.flatMap((g) => f[g].map((v) => [g, v] as const));

  const painel = (
    <div className="space-y-8">
      {opcoes.filter(([, , v]) => v.length > 1).map(([g, titulo, valores]) => (
        <fieldset key={g}>
          <legend className="mb-3 font-titulo text-xl">{titulo}</legend>
          <div className={g === "cor" ? "grid grid-cols-2 gap-x-2" : g === "tamanho" ? "flex flex-wrap gap-2" : ""}>
            {valores.map((v) => {
              const ligado = f[g].includes(v);
              const total = conta(g, v);
              const apagado = !ligado && total === 0;
              if (g === "tamanho") return <button key={v} type="button" aria-pressed={ligado} disabled={apagado} onClick={() => alternar(g, v)} className={`h-11 min-w-11 border px-2 transition-colors duration-300 disabled:opacity-35 ${ligado ? "border-casca bg-casca text-osso" : "border-casca/25 hover:border-casca"}`}>{v}</button>;
              return (
                <button key={v} type="button" aria-pressed={ligado} disabled={apagado} onClick={() => alternar(g, v)} className="flex min-h-10 w-full items-center gap-2.5 text-left leading-tight disabled:opacity-35">
                  {g === "cor"
                    ? <span className={`size-5 shrink-0 rounded-full border border-casca/20 outline-offset-2 transition-[outline-color] duration-300 ${ligado ? "outline outline-casca" : "outline outline-transparent"}`} style={{ background: CORES[v as CorId].hex }} />
                    : <span className="grid size-[1.1rem] shrink-0 place-items-center border border-casca/50"><span className={`size-2.5 bg-casca transition-transform duration-300 ease-avelar ${ligado ? "scale-100" : "scale-0"}`} /></span>}
                  <span>{nomeDe(g, v)}{g !== "cor" && <span className="text-casca/70"> ({total})</span>}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );

  return (
    <div className="pagina mt-10 lg:grid lg:grid-cols-[16.5rem_1fr] lg:gap-12">
      <aside aria-label="Filtros" className="sem-barra hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:pb-8 lg:pl-1">{painel}</aside>
      <div>
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-casca/15 pb-3">
          <button type="button" onClick={() => setGaveta(true)} className="flex h-11 items-center gap-2 lg:hidden"><Ajustes /> Filtrar{ativos.length > 0 && ` (${ativos.length})`}</button>
          <p className="hidden lg:block" aria-live="polite">{lista.length} {lista.length === 1 ? "peça" : "peças"}</p>
          <label className="flex items-center gap-2"><span className="hidden sm:inline">Ordenar por</span>
            <select aria-label="Ordenar por" value={ordem} onChange={(e) => gravar((q) => q.set("ordem", e.target.value))} className="h-11 bg-transparent pr-1 font-medium">
              {Object.entries(ORDENS).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
            </select>
          </label>
        </div>
        {ativos.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {ativos.map(([g, v]) => <button key={g + v} type="button" onClick={() => alternar(g, v)} aria-label={`Remover filtro ${nomeDe(g, v)}`} className="flex h-9 items-center gap-2 bg-linho px-3 text-[0.95rem]">{nomeDe(g, v)} <span aria-hidden>×</span></button>)}
            <button type="button" onClick={limpar} className="h-9 px-2 underline underline-offset-4">Limpar tudo</button>
          </div>
        )}
        {lista.length === 0 ? (
          <div className="grid justify-items-start gap-5 py-20">
            <p className="font-titulo text-3xl">Nenhuma peça com essa combinação</p>
            <p>Remova um dos filtros para ver mais opções.</p>
            <button type="button" onClick={limpar} className="botao">Limpar filtros</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {lista.map((p, i) => (
                <motion.div key={p.id} layout="position" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.6, ease: CURVA }}>
                  <CartaoProduto key={f.cor.join()} p={p} cor={p.cores.find((c) => f.cor.includes(c))} transicao prioridade={i < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      <Gaveta aberta={gaveta} fechar={() => setGaveta(false)} tipo="gaveta esquerda" rotulo="Filtros">
        <div className="flex h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-casca/15 px-6"><h2 className="text-2xl">Filtros</h2><button type="button" onClick={() => setGaveta(false)} aria-label="Fechar filtros" className="-mr-2 grid size-11 place-items-center"><Fechar /></button></div>
          <div className="flex-1 overflow-y-auto px-6 py-6">{gaveta && painel}</div>
          <div className="shrink-0 border-t border-casca/15 p-4"><button type="button" onClick={() => setGaveta(false)} className="botao w-full">Ver {lista.length} {lista.length === 1 ? "peça" : "peças"}</button></div>
        </div>
      </Gaveta>
    </div>
  );
}
