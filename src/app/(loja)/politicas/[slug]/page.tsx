import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLITICAS } from "@/dados/politicas";

interface Props { params: Promise<{ slug: string }> }
export const generateStaticParams = () => Object.keys(POLITICAS).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return Object.hasOwn(POLITICAS, slug) ? { title: POLITICAS[slug].titulo } : {};
}
export default async function PaginaPolitica({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(POLITICAS, slug)) notFound();
  const p = POLITICAS[slug];
  return (
    <div className="abaixo pagina grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-20">
      <nav aria-label="Políticas" className="sem-barra flex gap-6 overflow-x-auto lg:flex-col lg:gap-1 lg:pt-4">
        {Object.entries(POLITICAS).map(([s, x]) => <Link key={s} href={`/politicas/${s}`} aria-current={s === slug ? "page" : undefined} className="shrink-0 py-2 underline-offset-8 hover:underline aria-[current]:underline">{x.titulo}</Link>)}
      </nav>
      <article className="max-w-2xl">
        <h1 className="text-[clamp(2.4rem,5vw,4.2rem)]">{p.titulo}</h1>
        {p.blocos.map(([t, x]) => <section key={t} className="mt-10"><h2 className="mb-2 text-2xl">{t}</h2><p>{x}</p></section>)}
      </article>
    </div>
  );
}
