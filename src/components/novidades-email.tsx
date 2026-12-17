"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { emailValido } from "@/lib/validacao";
import { Seta } from "./icones";

/** INTEGRAÇÃO FUTURA: enviar o e-mail para a ferramenta de newsletter. */
export function NovidadesEmail() {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<"" | "erro" | "ok">("");
  return (
    <div className="min-h-28">
      <AnimatePresence mode="wait">
        {estado === "ok" ? (
          <motion.p key="ok" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm">Obrigado. Nesta demonstração o endereço não é enviado nem guardado.</motion.p>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -12 }} noValidate onSubmit={(e) => { e.preventDefault(); setEstado(emailValido(email) ? "ok" : "erro"); }} className="max-w-md">
            <label htmlFor="news" className="block">Receba as novidades por e-mail</label>
            <div className="flex items-center border-b border-osso/50 focus-within:border-osso">
              <input id="news" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setEstado(""); }} aria-invalid={estado === "erro"} placeholder="nome@email.com" className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-osso/55" />
              <button type="submit" aria-label="Cadastrar e-mail" className="group grid size-11 shrink-0 place-items-center"><Seta className="transition-transform duration-500 ease-avelar group-hover:translate-x-1" /></button>
            </div>
            {estado === "erro" && <p role="alert" className="mt-2">Confira o e-mail, por exemplo nome@email.com.</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
