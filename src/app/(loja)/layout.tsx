import type { ReactNode } from "react";
import { BuscaPainel } from "@/components/busca-painel";
import { Cabecalho } from "@/components/cabecalho";
import { GavetaSacola } from "@/components/gaveta-sacola";
import { Rodape } from "@/components/rodape";

export default function LayoutLoja({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="fixed left-4 top-2 z-50 -translate-y-20 bg-osso px-4 py-2 focus:translate-y-0">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo" className="min-h-[70vh]">{children}</main>
      <Rodape />
      <GavetaSacola />
      <BuscaPainel />
    </>
  );
}
