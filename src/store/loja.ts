"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import { estoque, produtoPorId } from "@/lib/catalogo";
import { REGRAS } from "@/dados/loja";
import type { ItemSacola } from "@/lib/preco";
import type { Pedido } from "@/lib/pedido";

type Variante = Pick<ItemSacola, "produtoId" | "cor" | "tamanho">;
export const chave = (i: Variante) => `${i.produtoId}|${i.cor}|${i.tamanho}`;
export const limite = (i: Variante) => Math.min(REGRAS.maxPorItem, estoque(i.produtoId, i.cor, i.tamanho));

interface Estado {
  itens: ItemSacola[];
  cupom: string | null;
  favoritos: string[];
  pedidos: Pedido[];
  adicionar: (...novos: ItemSacola[]) => void;
  mudarQuantidade: (k: string, q: number) => void;
  remover: (k: string) => void;
  definirCupom: (c: string | null) => void;
  alternarFavorito: (id: string) => void;
  concluir: (p: Pedido) => void;
}

/** Sacola, favoritos e pedidos, guardados no navegador (localStorage). */
export const useLoja = create<Estado>()(
  persist(
    (set) => ({
      itens: [],
      cupom: null,
      favoritos: [],
      pedidos: [],
      adicionar: (...novos) =>
        set((s) => {
          const itens = [...s.itens];
          for (const n of novos) {
            const i = itens.findIndex((x) => chave(x) === chave(n));
            if (i >= 0) itens[i] = { ...itens[i], quantidade: Math.min(limite(n), itens[i].quantidade + n.quantidade) };
            else itens.unshift({ ...n, quantidade: Math.min(limite(n), n.quantidade) });
          }
          return { itens };
        }),
      mudarQuantidade: (k, q) => set((s) => ({ itens: s.itens.map((i) => (chave(i) === k ? { ...i, quantidade: Math.max(1, Math.min(limite(i), q)) } : i)) })),
      remover: (k) => set((s) => ({ itens: s.itens.filter((i) => chave(i) !== k) })),
      definirCupom: (cupom) => set({ cupom }),
      alternarFavorito: (id) => set((s) => ({ favoritos: s.favoritos.includes(id) ? s.favoritos.filter((f) => f !== id) : [id, ...s.favoritos] })),
      concluir: (p) => set((s) => ({ pedidos: [p, ...s.pedidos], itens: [], cupom: null })),
    }),
    {
      name: "avelar",
      version: 1,
      skipHydration: true,
      partialize: ({ itens, cupom, favoritos, pedidos }) => ({ itens, cupom, favoritos, pedidos }),
      // descarta itens de produtos que saíram do catálogo
      merge: (salvo, atual) => {
        const s = (salvo ?? {}) as Partial<Estado>;
        return { ...atual, ...s, itens: (s.itens ?? []).filter((i) => produtoPorId(i.produtoId)), favoritos: (s.favoritos ?? []).filter((f) => produtoPorId(f)) };
      },
    },
  ),
);

/** true depois que os dados salvos foram lidos. Evita diferença entre servidor e navegador. */
export const usePronto = () =>
  useSyncExternalStore(
    (f) => useLoja.persist.onFinishHydration(f),
    () => useLoja.persist.hasHydrated(),
    () => false,
  );

type Painel = "sacola" | "busca" | "menu" | null;
interface Interface {
  painel: Painel;
  /** chave do último item adicionado, para destacar na gaveta */
  ultimo: string | null;
  abrir: (p: Painel, ultimo?: string) => void;
  fechar: () => void;
}
export const useInterface = create<Interface>((set) => ({
  painel: null,
  ultimo: null,
  abrir: (painel, ultimo) => set({ painel, ultimo: ultimo ?? null }),
  fechar: () => set({ painel: null }),
}));
