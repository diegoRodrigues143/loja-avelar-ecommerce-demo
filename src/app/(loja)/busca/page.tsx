import type { Metadata } from "next";
import Link from "next/link";
import { Vitrine } from "@/components/vitrine";
import { buscar, listarProdutos } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Busca" };

export default async function PaginaBusca({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const termo = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const achados = termo ? buscar(termo) : listarProdutos();
  return (
    <div className="abaixo">
      <div className="pagina">
        <h1 className="text-[clamp(2.2rem,5vw,4.2rem)]">{termo ? `Resultados para "${termo}"` : "Busca"}</h1>
        {!achados.length && (
          <div className="mt-6 space-y-6">
            <p>Não encontramos peças com esse termo. Tente o nome da peça, uma cor ou um tecido.</p>
            <Link href="/colecao/todos" className="botao">Ver todas as peças</Link>
          </div>
        )}
      </div>
      {achados.length > 0 && <Vitrine key={termo} produtos={achados} />}
    </div>
  );
}
