"use client";
/**
 * Vocabulário de movimento da Avelar:
 * Revelar (surge ao rolar), Sequencia (itens em ordem), Titulo (sobe linha a linha),
 * Porta (imagem se abre do centro) e Paralaxe (deslocamento lento na rolagem).
 */
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";

export const CURVA = [0.22, 0.8, 0.24, 1] as const;
const VER = { once: true, margin: "0px 0px -12% 0px" } as const;

export function Revelar({ children, className, atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={VER} transition={{ duration: 0.9, ease: CURVA, delay: atraso }}>
      {children}
    </motion.div>
  );
}

const pai: Variants = { antes: {}, depois: { transition: { staggerChildren: 0.09 } } };
const filho: Variants = { antes: { opacity: 0, y: 36 }, depois: { opacity: 1, y: 0, transition: { duration: 0.9, ease: CURVA } } };

export function Sequencia({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={pai} initial="antes" whileInView="depois" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {children}
    </motion.div>
  );
}
export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={filho}>{children}</motion.div>;
}

/** Cada linha sobe de trás de uma máscara. */
export function Titulo({ linhas, className, como = "h2", aoCarregar = false, atraso = 0 }: { linhas: string[]; className?: string; como?: "h1" | "h2"; aoCarregar?: boolean; atraso?: number }) {
  const Tag = como === "h1" ? motion.h1 : motion.h2;
  const gatilho = aoCarregar ? { animate: "depois" } : { whileInView: "depois", viewport: VER };
  return (
    <Tag className={className} initial="antes" {...gatilho} transition={{ staggerChildren: 0.12, delayChildren: atraso }}>
      {linhas.map((l, i) => (
        <span key={l} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span className="block" variants={{ antes: { y: "112%" }, depois: { y: 0 } }} transition={{ duration: 1.1, ease: CURVA }}>
            {l}{i < linhas.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Abre a imagem do centro para os lados, enquanto ela assenta no tamanho final. */
export function Porta({ children, className, aoCarregar = false, atraso = 0 }: { children: ReactNode; className?: string; aoCarregar?: boolean; atraso?: number }) {
  const reduzido = useReducedMotion();
  const gatilho = aoCarregar ? { animate: "aberta" } : { whileInView: "aberta", viewport: VER };
  return (
    <motion.div className={`relative ${className ?? ""}`} initial="fechada" {...gatilho}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{ fechada: { clipPath: reduzido ? "inset(0% 0% 0% 0%)" : "inset(0% 50% 0% 50%)" }, aberta: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.4, ease: CURVA, delay: atraso }}
      >
        <motion.div className="absolute inset-0" variants={{ fechada: { scale: 1.14 }, aberta: { scale: 1 } }} transition={{ duration: 1.9, ease: CURVA, delay: atraso }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Paralaxe({ children, className, forca = 8 }: { children: ReactNode; className?: string; forca?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // a porcentagem vale sobre a camada, que é maior que a moldura: compensa para nunca aparecer a borda
  const passo = forca / (1 + forca / 50);
  const y = useTransform(scrollYProgress, [0, 1], reduzido ? ["0%", "0%"] : [`-${passo}%`, `${passo}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-x-0" style={{ y, top: `-${forca}%`, bottom: `-${forca}%` }}>{children}</motion.div>
    </div>
  );
}
