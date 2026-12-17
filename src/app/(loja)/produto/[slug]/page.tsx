import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CartaoProduto } from "@/components/cartao-produto";
import { Conjunto } from "@/components/conjunto";
import { DetalheProduto } from "@/components/detalhe-produto";
import { Item, Sequencia, Titulo } from "@/components/movimento";
import type { CorId } from "@/dados/cores";
import { colecaoPorSlug, foto, precoAtual, produtoPorId, produtoPorSlug, semelhantes } from "@/lib/catalogo";

interface Props { params: Promise<{ slug: string }>; searchParams: Promise<{ cor?: string | string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = produtoPorSlug((await params).slug);
  return p ? { title: p.nome, description: p.resumo, openGraph: { images: [foto(p, p.cores[0])] } } : {};
}

export default async function PaginaProduto({ params, searchParams }: Props) {
  const p = produtoPorSlug((await params).slug);
  if (!p) notFound();
  const { cor } = await searchParams;
  const inicial = p.cores.find((c) => c === cor) ?? p.cores[0];
  const colecao = colecaoPorSlug(p.linha)!;
  const par = produtoPorId(p.combina[0]);
  const dados = {
    "@context": "https://schema.org", "@type": "Product", name: p.nome, description: p.resumo, material: p.composicao, brand: { "@type": "Brand", name: "Avelar" },
    offers: { "@type": "Offer", priceCurrency: "BRL", price: (precoAtual(p) / 100).toFixed(2), availability: "https://schema.org/InStock" },
  };

  return (
    <div className="abaixo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />
      <nav aria-label="Você está em" className="pagina mb-5 text-[0.95rem]">
        <ol className="flex flex-wrap gap-x-2">
          <li><Link href="/" className="underline-offset-4 hover:underline">Início</Link> <span aria-hidden>/</span></li>
          {p.categoria === "calcas" && <li><Link href="/colecao/calcas" className="underline-offset-4 hover:underline">Calças</Link> <span aria-hidden>/</span></li>}
          <li><Link href={`/colecao/${colecao.slug}`} className="underline-offset-4 hover:underline">{colecao.titulo}</Link></li>
        </ol>
      </nav>
      <DetalheProduto key={p.id} p={p} corInicial={inicial as CorId} />
      {par && <Conjunto key={`c-${p.id}`} a={p} b={par} />}
      <section className="pagina pt-28">
        <Titulo linhas={["Peças semelhantes"]} className="mb-10 text-[clamp(2rem,4vw,3.2rem)]" />
        <Sequencia className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">{semelhantes(p).map((x) => <Item key={x.id}><CartaoProduto p={x} /></Item>)}</Sequencia>
      </section>
    </div>
  );
}
