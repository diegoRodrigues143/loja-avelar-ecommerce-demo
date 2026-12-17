"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState, type CSSProperties } from "react";
import { buscar, listarProdutos, ordenar } from "@/lib/catalogo";
import { useInterface } from "@/store/loja";
import { CartaoProduto } from "./cartao-produto";
import { Gaveta } from "./gaveta";
import { Fechar, Seta } from "./icones";

const SUGESTOES = ["camiseta branca", "oversized", "jeans", "linho", "cargo oliva", "marinho"];
const POPULARES = ordenar(listarProdutos(), "vendidos").slice(0, 4);

export function BuscaPainel() {
  const { painel, fechar } = useInterface();
  const [termo, setTermo] = useState("");
  const adiado = useDeferredValue(termo.trim());
  const roteador = useRouter();
  const achados = adiado.length > 1 ? buscar(adiado) : null;
  const lista = (achados ?? POPULARES).slice(0, 4);

  const ir = () => {
    if (!termo.trim()) return;
    fechar();
    roteador.push(`/busca?q=${encodeURIComponent(termo.trim())}`);
  };

  return (
    <Gaveta aberta={painel === "busca"} fechar={fechar} tipo="topo" rotulo="Busca">
      {painel === "busca" && (
        <div className="pagina pb-12 pt-6">
          <form role="search" onSubmit={(e) => { e.preventDefault(); ir(); }} className="flex items-center gap-2 border-b border-casca/40">
            <label htmlFor="busca" className="sr-only">Buscar produtos</label>
            <input id="busca" autoFocus autoComplete="off" value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Peça, cor ou tecido" className="h-16 w-full bg-transparent font-titulo text-2xl outline-none placeholder:text-casca/50 sm:text-4xl" />
            <button type="submit" aria-label="Ver todos os resultados" className="grid size-11 shrink-0 place-items-center"><Seta /></button>
            <button type="button" onClick={fechar} aria-label="Fechar busca" className="grid size-11 shrink-0 place-items-center"><Fechar /></button>
          </form>
          {!achados && (
            <ul className="mt-4 flex flex-wrap gap-x-6">
              {SUGESTOES.map((s) => <li key={s}><button type="button" onClick={() => setTermo(s)} className="py-2 text-casca/80 underline-offset-4 hover:underline">{s}</button></li>)}
            </ul>
          )}
          <p className="mb-4 mt-6" aria-live="polite">{!achados ? "Mais procurados" : achados.length ? `${achados.length} ${achados.length === 1 ? "peça encontrada" : "peças encontradas"}` : `Nada encontrado para "${adiado}". Tente o nome da peça ou uma cor.`}</p>
          <div className="surge grid grid-cols-2 gap-4 md:grid-cols-4" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) fechar(); }}>
            {lista.map((p, i) => <div key={p.id} style={{ "--i": i } as CSSProperties}><CartaoProduto p={p} proporcao="aspect-square" /></div>)}
          </div>
          {achados && achados.length > 4 && <Link href={`/busca?q=${encodeURIComponent(adiado)}`} onClick={fechar} className="sublinhado mt-8 inline-block">Ver as {achados.length} peças</Link>}
        </div>
      )}
    </Gaveta>
  );
}
