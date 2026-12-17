import type { Metadata } from "next";
import { MeusPedidos } from "@/components/meus-pedidos";
export const metadata: Metadata = { title: "Minha conta" };
export default function PaginaConta() {
  return (
    <div className="abaixo pagina">
      <h1 className="text-[clamp(2.4rem,5vw,4.2rem)]">Minha conta</h1>
      <p className="mb-12 mt-4 max-w-xl">Nesta demonstração não há cadastro nem senha. Seus pedidos e favoritos ficam salvos neste navegador.</p>
      <MeusPedidos />
    </div>
  );
}
