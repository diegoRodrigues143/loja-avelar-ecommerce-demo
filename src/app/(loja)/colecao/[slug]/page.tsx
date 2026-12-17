import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Porta, Titulo } from "@/components/movimento";
import { Vitrine } from "@/components/vitrine";
import { colecaoPorSlug, produtosDaColecao } from "@/lib/catalogo";

interface Props { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = colecaoPorSlug((await params).slug);
  return c ? { title: c.titulo, description: c.texto } : {};
}

const TROCAS: Record<string, [string, string][]> = {
  camisetas: [["Todas", "camisetas"], ["Regular", "regular"], ["Oversized", "oversized"], ["Slim", "slim"], ["Heavy cotton", "heavy-cotton"]],
  calcas: [["Todas", "calcas"], ["Jeans", "jeans"], ["Sarja", "sarja"], ["Cargo", "cargo"]],
};

export default async function PaginaColecao({ params, searchParams }: Props) {
  const { slug } = await params;
  await searchParams; // filtros vêm da URL já no servidor
  const c = colecaoPorSlug(slug);
  if (!c) notFound();
  const abas = Object.values(TROCAS).find((l) => l.some(([, s]) => s === slug));

  return (
    <>
      <div className={`abaixo ${c.imagem ? "pb-0" : ""}`}>
        <div className="pagina flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <Titulo key={slug} como="h1" aoCarregar linhas={[c.titulo]} className="text-[clamp(2.8rem,7vw,6rem)]" />
          <p className="max-w-xs pb-2">{c.texto}</p>
        </div>
        {abas && (
          <nav aria-label="Linhas" className="pagina sem-barra mt-8 flex gap-7 overflow-x-auto">
            {abas.map(([nome, s]) => <Link key={s} href={`/colecao/${s}`} aria-current={s === slug ? "page" : undefined} className="shrink-0 border-b border-transparent py-2 transition-colors duration-300 hover:border-casca/40 aria-[current]:border-casca">{nome}</Link>)}
          </nav>
        )}
        {c.imagem && <Porta aoCarregar className="mt-8 h-[34vh] min-h-56 bg-linho sm:h-[46vh]"><Image src={c.imagem} alt="" fill preload sizes="100vw" quality={85} className="object-cover" /></Porta>}
      </div>
      <Vitrine key={slug} produtos={produtosDaColecao(slug)} ordemInicial={c.ordem} />
    </>
  );
}
