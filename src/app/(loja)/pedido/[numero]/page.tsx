import type { Metadata } from "next";
import { Confirmacao } from "@/components/confirmacao";
export const metadata: Metadata = { title: "Pedido recebido" };
export default async function PaginaPedido({ params }: { params: Promise<{ numero: string }> }) {
  return <div className="abaixo pagina"><Confirmacao numero={(await params).numero} /></div>;
}
