"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CURVA } from "./movimento";

/** Troca de imagem em cortina: a nova desce sobre a anterior, sem piscar. */
export function TrocaFoto({ src, alt, sizes, prioridade = false, className }: { src: string; alt: string; sizes: string; prioridade?: boolean; /** precisa definir a posição: relative ou absolute */ className: string }) {
  const reduzido = useReducedMotion();
  return (
    <div className={`overflow-hidden bg-linho ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={reduzido ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
          animate={reduzido ? { opacity: 1, zIndex: 1 } : { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }}
          exit={{ zIndex: 0, opacity: 0.999 }}
          transition={{ duration: 0.8, ease: CURVA, zIndex: { duration: 0 } }}
        >
          <Image src={src} alt={alt} fill sizes={sizes} preload={prioridade} className="object-cover" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
