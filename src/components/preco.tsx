import type { Produto } from "@/dados/produtos";
import { reais } from "@/lib/formato";

export function Preco({ p, className = "" }: { p: Produto; className?: string }) {
  if (!p.precoPromocional) return <span className={className}>{reais(p.preco)}</span>;
  return (
    <span className={className}>
      <span className="sr-only">De </span><s className="mr-2 opacity-60">{reais(p.preco)}</s>
      <span className="sr-only"> por </span><span className="font-medium">{reais(p.precoPromocional)}</span>
    </span>
  );
}
