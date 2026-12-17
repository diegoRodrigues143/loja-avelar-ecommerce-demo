import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { CartaoProduto } from "@/components/cartao-produto";
import { Carrossel } from "@/components/carrossel";
import { ListaVendidos } from "@/components/lista-vendidos";
import { Simbolo } from "@/components/logo";
import { Item, Paralaxe, Porta, Revelar, Sequencia, Titulo } from "@/components/movimento";
import { ReguaCores } from "@/components/regua-cores";
import { listarProdutos, ordenar, produtoPorId, produtosDaColecao } from "@/lib/catalogo";

const p = (id: string) => produtoPorId(id)!;

export default function Inicio() {
  // uma foto para telas largas e outra vertical para o celular
  const alt = "Pilha de camisetas lisas dobradas em tons de creme, avelã, oliva e marrom sobre um aparador de madeira";
  const { props: largo } = getImageProps({ src: "/ambiente/amb-hero.webp", alt, width: 2200, height: 1238, quality: 85, sizes: "100vw" });
  const { props: alto } = getImageProps({ src: "/ambiente/amb-hero-m.webp", alt, width: 832, height: 1216, sizes: "100vw", loading: "eager", fetchPriority: "high" });
  const camisetas = produtosDaColecao("camisetas");
  const novidades = ordenar(listarProdutos(), "novidades").slice(0, 4);
  const vendidos = ordenar(listarProdutos(), "vendidos").slice(0, 6);

  return (
    <>
      {/* Abertura */}
      <section className="relative h-[100svh] max-h-[62rem] min-h-[34rem] bg-copa text-osso">
        <Porta aoCarregar className="h-full">
          <picture>
            <source media="(min-aspect-ratio:1/1)" srcSet={largo.srcSet} sizes="100vw" />
            <img {...alto} alt={alt} className="absolute inset-0 size-full object-cover object-bottom [@media(min-aspect-ratio:1/1)]:object-[0%_60%]" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-copa/60 via-transparent to-copa/30 sm:bg-gradient-to-r sm:from-copa/55 sm:via-copa/10 sm:to-transparent" />
        </Porta>
        <div className="pagina absolute inset-0 flex flex-col justify-start pt-36 [@media(min-aspect-ratio:1/1)]:justify-center [@media(min-aspect-ratio:1/1)]:pt-24">
          <Titulo como="h1" aoCarregar atraso={0.5} linhas={["Feito para durar", "mais que a estação"]} className="text-[clamp(2.3rem,5.6vw,5.2rem)]" />
          <Revelar atraso={1}><p className="mt-5 max-w-md text-lg">Camisetas e calças lisas, em tecidos encorpados e cores que combinam entre si.</p></Revelar>
          <Revelar atraso={1.15} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/colecao/camisetas" className="botao bg-osso! text-casca! before:bg-avela!">Ver camisetas</Link>
            <Link href="/colecao/calcas" className="sublinhado">Ver calças</Link>
          </Revelar>
        </div>
      </section>

      {/* Destaques */}
      <section className="pagina pt-24 sm:pt-32" aria-labelledby="destaques">
        <div id="destaques" className="mb-12 grid items-end gap-6 md:grid-cols-2">
          <Titulo linhas={["Um guarda-roupa", "que se resolve sozinho"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
          <Revelar><p className="max-w-md md:ml-auto">Três peças para começar. Qualquer uma combina com as outras, em qualquer cor.</p></Revelar>
        </div>
        <Sequencia className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-[1.45fr_1fr_1fr] lg:items-end">
          <Item className="col-span-2 lg:col-span-1"><CartaoProduto p={p("pesada")} proporcao="aspect-[4/5] lg:aspect-[6/7]" sizes="(min-width:1024px) 42vw, 100vw" /></Item>
          <Item><CartaoProduto p={p("jeans-reto")} /></Item>
          <Item><CartaoProduto p={p("pregas")} /></Item>
        </Sequencia>
      </section>

      {/* Camisetas */}
      <section className="pt-28 sm:pt-36" aria-label="Camisetas">
        <Carrossel titulo="Camisetas" texto="Quatro modelagens, quatorze cores, nenhuma estampa." href="/colecao/camisetas" rotuloLink="Ver todas as camisetas" produtos={camisetas.slice(0, 8)} />
      </section>

      {/* Coleção */}
      <section className="relative mt-28 text-osso sm:mt-36">
        <Paralaxe className="h-[78vh] min-h-[30rem]"><Image src="/ambiente/amb-poltrona.webp" alt="Homem de costas em uma poltrona de couro, de camiseta creme, diante de uma janela para o jardim" fill sizes="(max-width:1024px) 250vw, 100vw" quality={85} className="object-cover object-[80%_50%] lg:object-center" /></Paralaxe>
        <div className="absolute inset-0 bg-gradient-to-t from-casca/75 via-casca/15 to-transparent" />
        <div className="pagina absolute inset-x-0 bottom-0 pb-12 sm:pb-16">
          <Titulo linhas={["Heavy cotton:", "o peso que segura a forma"]} className="text-[clamp(2rem,4.6vw,4.2rem)]" />
          <Revelar className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md">Malhas de 240 a 300 g/m². Caem retas, não marcam e continuam assim depois de muitas lavagens.</p>
            <Link href="/colecao/heavy-cotton" className="sublinhado">Conhecer a linha</Link>
          </Revelar>
        </div>
      </section>

      {/* Comprar pela cor */}
      <section className="pt-24 sm:pt-32"><ReguaCores /></section>

      {/* Calças */}
      <section className="pagina pt-28 sm:pt-36">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Titulo linhas={["Calças em três tecidos"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
          <Link href="/colecao/calcas" className="sublinhado">Ver todas as calças</Link>
        </div>
        <div className="grid gap-x-5 gap-y-10 md:grid-cols-3">
          {([["Jeans", "jeans", "/produtos/jeans-reto/indigo-2.webp", "Denim de 11 a 13 oz, sem rasgos."], ["Sarja", "sarja", "/produtos/chino-reta/areia-2.webp", "Chino, pregas e cordão."], ["Cargo", "cargo", "/produtos/cargo-reta/oliva-2.webp", "Só os bolsos que importam."]] as const).map(([nome, slug, src, texto], i) => (
            <Link key={slug} href={`/colecao/${slug}`} className={`group block ${i === 1 ? "md:mt-16" : ""}`}>
              <Porta className="aspect-[4/5] bg-linho" atraso={i * 0.12}><Image src={src} alt="" fill sizes="(min-width:768px) 31vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-avelar group-hover:scale-[1.04]" /></Porta>
              <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="text-3xl">{nome}</h3><p className="text-right text-casca/80">{texto}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* Novidades */}
      <section className="pagina grid gap-x-5 gap-y-12 pt-28 sm:pt-36 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Porta className="aspect-[4/5] bg-linho lg:aspect-auto lg:h-[calc(100vh-9rem)]">
            <Image src="/ambiente/amb-cargo.webp" alt="Homem de camiseta marfim e calça cargo oliva caminhando entre colunas de concreto" fill sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-casca/65 to-transparent to-50%" />
          </Porta>
          <div className="pointer-events-none relative -mt-32 px-6 text-osso sm:px-8">
            <h2 className="text-4xl sm:text-5xl">Novidades</h2>
            <Link href="/colecao/novidades" className="sublinhado pointer-events-auto mt-3 inline-block">Ver o que chegou</Link>
          </div>
        </div>
        <Sequencia className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:pt-16">
          {novidades.map((x, i) => <Item key={x.id} className={i % 2 ? "sm:mt-16" : ""}><CartaoProduto p={x} /></Item>)}
        </Sequencia>
      </section>

      {/* Mais vendidos */}
      <section className="pt-28 sm:pt-36"><ListaVendidos produtos={vendidos} /></section>

      {/* A marca */}
      <section className="mt-28 bg-linho sm:mt-36">
        <div className="pagina grid items-center gap-12 py-20 md:grid-cols-[1fr_1.1fr] md:gap-20 lg:py-28">
          <Porta className="aspect-[4/5]"><Image src="/ambiente/amb-atelie.webp" alt="Mãos de um artesão alisando tecido de algodão sobre a mesa de corte" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></Porta>
          <div>
            <Simbolo className="mb-8 w-14 text-avela-escura" />
            <Titulo linhas={["Fazemos poucas coisas,", "e as fazemos bem"]} className="text-[clamp(2rem,3.6vw,3.2rem)]" />
            <Revelar>
              <p className="mt-6 max-w-lg text-lg">A Avelar parte de uma pergunta simples: quantas roupas você usa de verdade? Desenhamos só essas, em bons tecidos, sem estampa e sem logotipo do lado de fora.</p>
              <Link href="/a-marca" className="sublinhado mt-8 inline-block">Conhecer a marca</Link>
            </Revelar>
          </div>
        </div>
      </section>
    </>
  );
}
