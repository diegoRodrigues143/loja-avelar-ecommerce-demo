import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Simbolo } from "@/components/logo";
import { Item, Paralaxe, Porta, Revelar, Sequencia, Titulo } from "@/components/movimento";

export const metadata: Metadata = { title: "A marca", description: "Por que a Avelar faz só roupas básicas, lisas e bem construídas." };

const PRINCIPIOS = [
  ["Primeiro o tecido", "Escolhemos a malha antes do desenho. O peso, a fibra e o toque decidem como a peça vai cair e quanto vai durar."],
  ["Sem logotipo do lado de fora", "A marca fica na etiqueta interna. O que se vê é o corte e a cor."],
  ["Uma paleta só", "As cores foram pensadas juntas. Uma camiseta de hoje combina com a calça da próxima temporada."],
];

export default function PaginaMarca() {
  return (
    <>
      <section className="abaixo pagina grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
        <Titulo como="h1" aoCarregar linhas={["O básico merece", "o mesmo cuidado"]} className="text-[clamp(2.8rem,7vw,6.4rem)]" />
        <Revelar atraso={0.4}><p className="max-w-md pb-3 text-lg">Avelar é um sobrenome português e também o nome antigo de um campo de aveleiras, árvores de crescimento lento. O nome combina com o jeito que escolhemos trabalhar.</p></Revelar>
      </section>
      <Paralaxe className="mt-14 h-[70vh] min-h-96"><Image src="/ambiente/amb-loja.webp" alt="Interior de uma loja pequena com paredes verdes, estantes de nogueira e camisetas dobradas" fill preload sizes="100vw" quality={85} className="object-cover" /></Paralaxe>
      <section className="pagina grid gap-12 pt-24 md:grid-cols-2 md:gap-20 md:pt-32">
        <Porta className="aspect-[4/5]"><Image src="/ambiente/amb-algodao.webp" alt="Malha de algodão cru dobrada, vista de perto" fill sizes="(min-width:768px) 46vw, 100vw" className="object-cover" /></Porta>
        <div className="self-center">
          <Titulo linhas={["Menos peças,", "mais usadas"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
          <Revelar><div className="mt-6 max-w-lg space-y-5 text-lg">
            <p>A maior parte do guarda-roupa fica parada. O que sai toda semana é quase sempre simples: uma boa camiseta, um jeans reto, uma calça de sarja.</p>
            <p>É só isso que fazemos. Sem coleção cápsula, sem estampa do mês. Quando uma peça funciona, ela continua em linha e nós melhoramos o que der.</p>
          </div></Revelar>
        </div>
      </section>
      <section className="mt-28 bg-copa text-osso">
        <Sequencia className="pagina grid gap-12 py-24 md:grid-cols-3">
          {PRINCIPIOS.map(([t, x]) => <Item key={t}><h2 className="mb-4 text-3xl">{t}</h2><p className="max-w-sm">{x}</p></Item>)}
        </Sequencia>
      </section>
      <section className="pagina grid justify-items-center gap-6 pt-28 text-center">
        <Simbolo className="w-16 text-avela-escura" />
        <Titulo linhas={["Comece por uma camiseta"]} className="text-[clamp(2rem,4vw,3.6rem)]" />
        <Link href="/produto/camiseta-essencial" className="botao">Ver a Camiseta Essencial</Link>
      </section>
    </>
  );
}
