/**
 * Porta de entrada única para os produtos. As telas só usam estas funções:
 * para ligar um banco ou um CMS, troque o conteúdo daqui e mantenha as assinaturas.
 */
import { PRODUTOS, type Produto } from "@/dados/produtos";
import { COLECOES } from "@/dados/colecoes";
import { CORES, type CorId } from "@/dados/cores";

export const listarProdutos = () => PRODUTOS;
export const produtoPorId = (id: string) => PRODUTOS.find((p) => p.id === id);
export const produtoPorSlug = (slug: string) => PRODUTOS.find((p) => p.slug === slug);
export const colecaoPorSlug = (slug: string) => COLECOES.find((c) => c.slug === slug);

export const precoAtual = (p: Produto) => p.precoPromocional ?? p.preco;
export const foto = (p: Pick<Produto, "id">, cor: string, n: 1 | 2 | 3 = 1) => `/produtos/${p.id}/${cor}-${n}.webp`;
export const ehNovo = (p: Produto) => p.lancamento >= "2026-10-01";
export const nomeCor = (cor: string) => CORES[cor as CorId]?.nome ?? cor;

export type Ordem = "relevancia" | "novidades" | "vendidos" | "menor" | "maior";
export const ORDENS: Record<Ordem, string> = {
  relevancia: "Seleção Avelar",
  novidades: "Mais recentes",
  vendidos: "Mais vendidos",
  menor: "Menor preço",
  maior: "Maior preço",
};

export function ordenar(lista: Produto[], ordem: Ordem): Produto[] {
  const l = [...lista];
  switch (ordem) {
    case "novidades": return l.sort((a, b) => b.lancamento.localeCompare(a.lancamento));
    case "vendidos": return l.sort((a, b) => b.vendas - a.vendas);
    case "menor": return l.sort((a, b) => precoAtual(a) - precoAtual(b));
    case "maior": return l.sort((a, b) => precoAtual(b) - precoAtual(a));
    default: return l.sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque));
  }
}

export function produtosDaColecao(slug: string): Produto[] {
  const c = colecaoPorSlug(slug);
  return c ? ordenar(PRODUTOS.filter(c.filtro), c.ordem ?? "relevancia") : [];
}

/** Estoque fictício, sempre igual para a mesma combinação. Trocar pela consulta real. */
export function estoque(id: string, cor: string, tamanho: string): number {
  let h = 7;
  for (const c of `${id}|${cor}|${tamanho}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  h = (h ^ (h >>> 13)) >>> 0;
  return h % 11 === 0 ? 0 : 3 + (h % 14);
}

const limpar = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Busca por nome, linha, modelagem, cor e tecido. Todas as palavras precisam aparecer. */
export function buscar(termo: string): Produto[] {
  const palavras = limpar(termo).split(/\s+/).filter(Boolean).map((t) => (t.length > 5 ? t.replace(/s$/, "") : t));
  if (!palavras.length) return [];
  const achados: { p: Produto; peso: number }[] = [];
  for (const p of PRODUTOS) {
    const nome = limpar(p.nome);
    const tudo = limpar([p.nome, p.categoria, p.linha, p.modelagem, p.resumo, p.composicao, p.tecido, ...p.cores.map((c) => CORES[c].nome)].join(" "));
    if (palavras.every((t) => tudo.includes(t))) achados.push({ p, peso: palavras.filter((t) => nome.includes(t)).length });
  }
  return achados.sort((a, b) => b.peso - a.peso || b.p.vendas - a.p.vendas).map((x) => x.p);
}

export function semelhantes(p: Produto, n = 4): Produto[] {
  const pontos = (o: Produto) => (o.linha === p.linha ? 3 : 0) + (o.modelagem === p.modelagem ? 2 : 0) + (o.categoria === p.categoria ? 1 : 0) + o.vendas / 10000;
  return PRODUTOS.filter((o) => o.id !== p.id).sort((a, b) => pontos(b) - pontos(a)).slice(0, n);
}
