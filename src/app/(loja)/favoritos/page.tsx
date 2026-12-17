import type { Metadata } from "next";
import { GradeFavoritos } from "@/components/grade-favoritos";
export const metadata: Metadata = { title: "Favoritos" };
export default function PaginaFavoritos() {
  return <div className="abaixo pagina"><h1 className="mb-10 text-[clamp(2.4rem,5vw,4.2rem)]">Favoritos</h1><GradeFavoritos /></div>;
}
