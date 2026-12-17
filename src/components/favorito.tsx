"use client";
import { motion } from "motion/react";
import { useLoja, usePronto } from "@/store/loja";
import { Coracao } from "./icones";

export function Favorito({ id, nome, className = "" }: { id: string; nome: string; className?: string }) {
  const pronto = usePronto();
  const marcado = useLoja((s) => s.favoritos.includes(id)) && pronto;
  const alternar = useLoja((s) => s.alternarFavorito);
  return (
    <button type="button" aria-pressed={marcado} aria-label={marcado ? `Remover ${nome} dos favoritos` : `Salvar ${nome} nos favoritos`} onClick={() => alternar(id)} className={`grid size-11 place-items-center ${className}`}>
      <motion.span key={String(marcado)} initial={pronto ? { scale: 0.6 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 14 }}>
        <Coracao cheio={marcado} />
      </motion.span>
    </button>
  );
}
