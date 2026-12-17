import type { Metadata } from "next";
import Link from "next/link";
import { Checkout } from "@/components/checkout";
import { Cadeado } from "@/components/icones";
import { Logo } from "@/components/logo";
import { LOJA } from "@/dados/loja";

export const metadata: Metadata = { title: "Finalizar compra" };

export default function PaginaCheckout() {
  return (
    <>
      <header className="border-b border-casca/15">
        <div className="pagina flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" aria-label="Avelar, página inicial"><Logo className="text-xl sm:text-2xl" /></Link>
          <Link href="/sacola" className="underline underline-offset-4">Voltar à sacola</Link>
        </div>
      </header>
      <main className="pagina pb-24"><Checkout /></main>
      <footer className="border-t border-casca/15">
        <div className="pagina flex flex-wrap justify-between gap-4 py-6 text-[0.95rem]">
          <p className="flex items-center gap-2"><Cadeado /> Ajuda: {LOJA.telefone}, {LOJA.horario.toLowerCase()}</p>
          <p className="flex gap-5"><Link href="/politicas/trocas" className="underline underline-offset-4">Trocas</Link><Link href="/politicas/privacidade" className="underline underline-offset-4">Privacidade</Link></p>
        </div>
      </footer>
    </>
  );
}
