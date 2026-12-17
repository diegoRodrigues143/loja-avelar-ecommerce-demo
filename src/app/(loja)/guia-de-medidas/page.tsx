import type { Metadata } from "next";
import { TabelaMedidas } from "@/components/guia-medidas";
export const metadata: Metadata = { title: "Guia de medidas" };
export default function PaginaGuia() {
  return (
    <div className="abaixo pagina max-w-4xl!">
      <h1 className="text-[clamp(2.4rem,5vw,4.2rem)]">Guia de medidas</h1>
      <p className="mt-4 max-w-xl">A forma mais segura é medir uma peça sua que veste bem, sobre uma superfície plana, e comparar com a tabela.</p>
      <h2 className="mb-4 mt-14 text-3xl">Camisetas</h2><TabelaMedidas tipo="camisetas" />
      <h2 className="mb-4 mt-14 text-3xl">Calças</h2><TabelaMedidas tipo="calcas" />
    </div>
  );
}
