import type { Metadata } from "next";
import { SacolaCompleta } from "@/components/sacola-completa";
export const metadata: Metadata = { title: "Sacola" };
export default function PaginaSacola() {
  return <div className="abaixo pagina"><h1 className="mb-8 text-[clamp(2.4rem,5vw,4.2rem)]">Sua sacola</h1><SacolaCompleta /></div>;
}
