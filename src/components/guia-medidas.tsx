import { MEDIDAS } from "@/dados/medidas";

export function TabelaMedidas({ tipo }: { tipo: keyof typeof MEDIDAS }) {
  const m = MEDIDAS[tipo];
  return (
    <div>
      <table className="w-full text-left tabular-nums">
        <thead><tr className="border-b border-casca/40">{m.colunas.map((c) => <th key={c} scope="col" className="py-3 pr-2 font-medium">{c}</th>)}</tr></thead>
        <tbody>{m.linhas.map((l) => <tr key={l[0]} className="border-b border-casca/15 transition-colors hover:bg-linho">{l.map((v, i) => (i ? <td key={i} className="py-3 pr-2">{v} cm</td> : <th key={i} scope="row" className="py-3 pr-2 font-medium">{v}</th>))}</tr>)}</tbody>
      </table>
      <p className="mt-4 text-[0.95rem]">{m.nota}</p>
    </div>
  );
}
