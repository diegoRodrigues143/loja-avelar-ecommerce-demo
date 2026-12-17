import type { Metadata } from "next";
import Image from "next/image";
import { FormularioContato } from "@/components/formulario-contato";
import { Porta } from "@/components/movimento";
import { LOJA } from "@/dados/loja";

export const metadata: Metadata = { title: "Contato" };

export default function PaginaContato() {
  return (
    <div className="abaixo pagina grid gap-14 lg:grid-cols-2 lg:gap-24">
      <div>
        <h1 className="text-[clamp(2.4rem,5vw,4.2rem)]">Fale com a gente</h1>
        <p className="mt-4 max-w-md">Dúvida sobre tamanho, pedido ou troca? Respondemos em até um dia útil.</p>
        <FormularioContato />
      </div>
      <div>
        <Porta aoCarregar className="aspect-[4/3] bg-linho"><Image src="/ambiente/amb-cores.webp" alt="Camisetas dobradas organizadas por tom" fill preload sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></Porta>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div><dt className="font-titulo text-xl">Atendimento</dt><dd className="mt-1">{LOJA.email}<br />{LOJA.telefone}<br />WhatsApp {LOJA.whatsapp}<br />{LOJA.horario}</dd></div>
          <div><dt className="font-titulo text-xl">Endereço</dt><dd className="mt-1">{LOJA.endereco.map((l) => <span key={l} className="block">{l}</span>)}</dd></div>
          <div><dt className="font-titulo text-xl">Redes</dt><dd className="mt-1">{LOJA.redes.map((r) => <span key={r.nome} className="block">{r.nome}: {r.usuario}</span>)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
