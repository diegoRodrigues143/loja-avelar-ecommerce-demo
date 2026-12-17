"use client";
import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { emailValido } from "@/lib/validacao";

/** INTEGRAÇÃO FUTURA: enviar para o e-mail ou a ferramenta de atendimento. */
export function FormularioContato() {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const alvo = e.currentTarget;
    const f = Object.fromEntries(new FormData(alvo)) as Record<string, string>;
    const x: Record<string, string> = {};
    if (!f.nome.trim()) x.nome = "Informe seu nome.";
    if (!emailValido(f.email)) x.email = "Confira o e-mail.";
    if (f.mensagem.trim().length < 10) x.mensagem = "Conte um pouco mais, com pelo menos 10 letras.";
    setErros(x);
    const primeiro = Object.keys(x)[0];
    if (primeiro) (alvo.elements.namedItem(primeiro) as HTMLElement | null)?.focus();
    else setOk(true);
  };
  if (ok) return <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10 bg-linho p-8"><p className="font-titulo text-2xl">Mensagem simulada</p><p className="mt-2">Nesta demonstração ela não é enviada. Na loja real, chegaria ao atendimento.</p><button type="button" onClick={() => setOk(false)} className="mt-4 underline underline-offset-4">Escrever outra</button></motion.div>;
  const erro = (k: string) => erros[k] && <span id={`c-${k}-erro`} className="mt-1 block text-[0.95rem] text-erro">{erros[k]}</span>;
  const a11y = (k: string) => ({ "aria-invalid": !!erros[k], "aria-describedby": erros[k] ? `c-${k}-erro` : undefined });
  return (
    <form noValidate onSubmit={enviar} className="mt-10 space-y-5">
      <div><label htmlFor="c-nome" className="mb-1.5 block">Nome</label><input id="c-nome" name="nome" autoComplete="name" className="campo" {...a11y("nome")} />{erro("nome")}</div>
      <div><label htmlFor="c-email" className="mb-1.5 block">E-mail</label><input id="c-email" name="email" type="email" autoComplete="email" className="campo" {...a11y("email")} />{erro("email")}</div>
      <div><label htmlFor="c-assunto" className="mb-1.5 block">Assunto</label><select id="c-assunto" name="assunto" className="campo">{["Tamanhos", "Meu pedido", "Trocas", "Outro"].map((o) => <option key={o}>{o}</option>)}</select></div>
      <div><label htmlFor="c-msg" className="mb-1.5 block">Mensagem</label><textarea id="c-msg" name="mensagem" rows={5} className="campo h-auto! py-3" {...a11y("mensagem")} />{erro("mensagem")}</div>
      <button type="submit" className="botao">Enviar mensagem</button>
    </form>
  );
}
