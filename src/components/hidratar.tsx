"use client";
import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { useLoja } from "@/store/loja";

export function Provedores({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useLoja.persist.rehydrate();
    // mantém a sacola igual em outras abas abertas
    const f = (e: StorageEvent) => { if (e.key === "avelar") void useLoja.persist.rehydrate(); };
    window.addEventListener("storage", f);
    return () => window.removeEventListener("storage", f);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
