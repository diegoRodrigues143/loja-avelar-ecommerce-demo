"use client";
import { useState } from "react";
import { CUPONS } from "@/dados/loja";
import { reais } from "@/lib/formato";
import { normalizarCupom, type Totais } from "@/lib/preco";
import { useLoja } from "@/store/loja";
import { Certo } from "./icones";

export function CampoCupom() {
  const { cupom, definirCupom } = useLoja();
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  if (cupom) {
    return (
      <div className="flex items-center justify-between gap-3 bg-linho px-4 py-2.5">
        <p className="flex items-center gap-2"><Certo /> <span><b className="font-medium">{cupom}</b>: {CUPONS[cupom]?.descricao}</span></p>
        <button type="button" onClick={() => definirCupom(null)} className="py-1 underline underline-offset-4">Remover</button>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); const c = normalizarCupom(texto); if (c) { definirCupom(c); setErro(""); setTexto(""); } else setErro(texto.trim() ? "Este cupom não existe ou já expirou." : "Digite o código do cupom."); }}>
      <label htmlFor="cupom" className="mb-1.5 block text-[0.95rem]">Cupom de desconto</label>
      <div className="flex">
        <input id="cupom" value={texto} autoComplete="off" onChange={(e) => { setTexto(e.target.value); setErro(""); }} aria-invalid={!!erro} aria-describedby={erro ? "cupom-erro" : undefined} placeholder="BEMVINDO10" className="campo uppercase placeholder:text-casca/40" />
        <button type="submit" className="shrink-0 border border-l-0 border-casca/30 px-5 transition-colors duration-300 hover:bg-linho">Aplicar</button>
      </div>
      {erro && <p id="cupom-erro" role="alert" className="mt-1.5 text-[0.95rem] text-erro">{erro}</p>}
    </form>
  );
}

const Linha = ({ nome, valor }: { nome: string; valor: string }) => <div className="flex justify-between gap-4"><dt>{nome}</dt><dd className="tabular-nums">{valor}</dd></div>;

export function LinhasTotais({ t, semFrete = "Calculado com o CEP" }: { t: Totais; semFrete?: string }) {
  return (
    <dl className="space-y-2">
      <Linha nome={`${t.pecas} ${t.pecas === 1 ? "peça" : "peças"}`} valor={reais(t.cheio)} />
      {t.promocao > 0 && <Linha nome="Desconto das ofertas" valor={`− ${reais(t.promocao)}`} />}
      <Linha nome="Subtotal" valor={reais(t.subtotal)} />
      {t.cupom > 0 && <Linha nome="Cupom" valor={`− ${reais(t.cupom)}`} />}
      {t.pix > 0 && <Linha nome="Desconto do Pix (5%)" valor={`− ${reais(t.pix)}`} />}
      <Linha nome="Frete" valor={t.frete === null ? semFrete : t.frete === 0 ? "Grátis" : reais(t.frete)} />
      <div className="flex items-baseline justify-between gap-4 border-t border-casca/20 pt-4">
        <dt className="font-medium">Total</dt>
        <dd className="font-titulo text-3xl tabular-nums" aria-live="polite">{reais(t.total)}</dd>
      </div>
    </dl>
  );
}
