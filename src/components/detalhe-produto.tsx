"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, ViewTransition, type PointerEvent } from "react";
import type { Produto } from "@/dados/produtos";
import { CORES, type CorId } from "@/dados/cores";
import { LOJA, REGRAS } from "@/dados/loja";
import { estoque, foto, precoAtual } from "@/lib/catalogo";
import { mascaraCep, reais } from "@/lib/formato";
import { calcularFrete } from "@/lib/frete";
import { parcelas, valorFrete } from "@/lib/preco";
import { chave, useInterface, useLoja } from "@/store/loja";
import { Favorito } from "./favorito";
import { TrocaFoto } from "./foto";
import { Gaveta } from "./gaveta";
import { TabelaMedidas } from "./guia-medidas";
import { Certo, Fechar, Regua } from "./icones";
import { CURVA } from "./movimento";
import { Preco } from "./preco";
import { SeletorTamanho } from "./seletor-tamanho";

const VISTAS = [1, 2, 3] as const;
const NOMES = { 1: "frente", 2: "vestida", 3: "detalhe do tecido" };

export function DetalheProduto({ p, corInicial }: { p: Produto; corInicial: CorId }) {
  const [cor, setCor] = useState(corInicial);
  const [vista, setVista] = useState<1 | 2 | 3>(1);
  const [tamanho, setTamanho] = useState<string | null>(null);
  const [erro, setErro] = useState(false);
  const [estado, setEstado] = useState<"" | "somando" | "ok">("");
  const [guia, setGuia] = useState(false);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [cep, setCep] = useState("");
  const [fixa, setFixa] = useState(false);
  const toque = useRef(0);
  const botao = useRef<HTMLButtonElement>(null);
  const adicionar = useLoja((s) => s.adicionar);
  const abrir = useInterface((s) => s.abrir);
  const preco = precoAtual(p);
  const pix = Math.round(preco * (1 - REGRAS.descontoPix));
  const parc = parcelas(preco).at(-1)!;
  const fretes = calcularFrete(cep);

  // barra de compra no celular, só depois que o botão principal sai da tela
  useEffect(() => {
    const b = botao.current;
    if (!b) return;
    const o = new IntersectionObserver(([e]) => setFixa(!e.isIntersecting && e.boundingClientRect.top < 0));
    o.observe(b);
    return () => o.disconnect();
  }, []);

  const mudarCor = (c: CorId) => {
    setCor(c);
    setZoom(null);
    if (tamanho && estoque(p.id, c, tamanho) === 0) setTamanho(null);
    window.history.replaceState(null, "", c === p.cores[0] ? window.location.pathname : `?cor=${c}`);
  };
  const comprar = () => {
    if (estado) return;
    if (!tamanho) {
      setErro(true);
      document.getElementById("tamanhos")?.scrollIntoView({ block: "center" });
      return;
    }
    const item = { produtoId: p.id, cor, tamanho, quantidade: 1 };
    setEstado("somando");
    setTimeout(() => {
      adicionar(item);
      setEstado("ok");
      setTimeout(() => { abrir("sacola", chave(item)); setEstado(""); }, 650);
    }, 350);
  };
  const mover = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  const rotulo = estado === "ok" ? "Na sacola" : estado === "somando" ? "Adicionando" : "Adicionar à sacola";

  return (
    <div className="pagina grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14">
      {/* Galeria */}
      <div className="flex flex-col-reverse gap-3 self-start md:grid md:grid-cols-[5.5rem_1fr] lg:sticky lg:top-28">
        <div className="flex gap-3 md:flex-col" role="group" aria-label="Fotos do produto">
          {VISTAS.map((n) => (
            <button key={n} type="button" aria-pressed={vista === n} aria-label={`Ver ${NOMES[n]}`} onClick={() => { setVista(n); setZoom(null); }} className="relative block aspect-[4/5] w-20 overflow-hidden bg-linho md:w-full">
              <Image src={foto(p, cor, n)} alt="" fill sizes="6rem" className="object-cover" />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-casca transition-transform duration-500 ease-avelar ${vista === n ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
        </div>
        <div className="relative">
          <button
            type="button"
            aria-label={zoom ? "Reduzir foto" : "Ampliar foto"}
            className={`relative block aspect-[4/5] w-full overflow-hidden bg-linho lg:max-h-[calc(100dvh-9rem)] ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            onClick={(e) => setZoom(zoom ? null : { x: e.detail ? mover(e as unknown as PointerEvent<HTMLElement>).x : 50, y: e.detail ? mover(e as unknown as PointerEvent<HTMLElement>).y : 40 })}
            onPointerMove={(e) => { if (zoom && e.pointerType === "mouse") setZoom(mover(e)); }}
            onPointerLeave={() => setZoom(null)}
            onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const d = e.changedTouches[0].clientX - toque.current;
              if (Math.abs(d) > 50 && !zoom) { e.preventDefault(); setVista((v) => (((v - 1 + (d < 0 ? 1 : 2)) % 3) + 1) as 1 | 2 | 3); }
            }}
          >
            <ViewTransition name={`foto-${p.id}`} share="foto-produto">
              <div className="absolute inset-0 transition-transform duration-500 ease-avelar" style={{ transform: zoom ? "scale(2)" : "none", transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%" }}>
                <TrocaFoto src={foto(p, cor, vista)} alt={`${p.nome} em ${CORES[cor].nome}, ${NOMES[vista]}`} sizes="(min-width:1024px) 54vw, 100vw" prioridade className="absolute inset-0" />
              </div>
            </ViewTransition>
          </button>
          <Favorito id={p.id} nome={p.nome} className="absolute right-2 top-2 z-[4]" />
        </div>
      </div>

      {/* Compra */}
      <div className="surge min-w-0 lg:pt-4">
        <div>
          <h1 className="text-[clamp(2rem,3.4vw,3.2rem)]">{p.nome}</h1>
          <p className="mt-3 text-lg">{p.resumo}</p>
          <p className="mt-6"><Preco p={p} className="text-2xl" /></p>
          <p className="mt-1">{reais(pix)} no Pix ou {parc.vezes}x de {reais(parc.valor)} sem juros</p>
        </div>

        <div className="mt-8">
          <p className="mb-2">Cor: <span className="font-medium">{CORES[cor].nome}</span></p>
          <div role="radiogroup" aria-label="Cor" className="-ml-1 flex flex-wrap">
            {p.cores.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={c === cor} aria-label={CORES[c].nome} title={CORES[c].nome} onClick={() => mudarCor(c)} className="relative grid size-12 place-items-center">
                <span className="size-8 rounded-full border border-casca/20" style={{ background: CORES[c].hex }} />
                {c === cor && <motion.span layoutId="cor-ativa" className="absolute inset-0.5 rounded-full border border-casca" transition={{ duration: 0.45, ease: CURVA }} />}
              </button>
            ))}
          </div>
        </div>

        <div id="tamanhos" className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-4">
            <p>Tamanho{tamanho && <>: <span className="font-medium">{tamanho}</span></>}</p>
            <button type="button" onClick={() => setGuia(true)} className="flex items-center gap-2 py-1 underline underline-offset-4"><Regua /> Guia de medidas</button>
          </div>
          <SeletorTamanho p={p} cor={cor} valor={tamanho} erro={erro} mudar={(t) => { setTamanho(t); setErro(false); }} />
          <p className={`mt-2.5 min-h-6 text-[0.95rem] ${erro ? "text-erro" : ""}`} role={erro ? "alert" : undefined}>
            {erro ? "Escolha um tamanho para continuar." : tamanho ? "Em estoque, pronto para envio." : p.tamanhos.some((t) => estoque(p.id, cor, t) === 0) ? "Tamanhos riscados estão esgotados nesta cor." : "Todos os tamanhos disponíveis nesta cor."}
          </p>
        </div>

        <div className="mt-4">
          <button ref={botao} type="button" onClick={comprar} className="botao w-full" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={rotulo} initial={{ y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -26, opacity: 0 }} transition={{ duration: 0.4, ease: CURVA }} className="flex items-center gap-2">{estado === "ok" && <Certo />}{rotulo}</motion.span>
            </AnimatePresence>
          </button>
          <ul className="mt-5 space-y-1 text-[0.95rem]">
            <li>Frete econômico grátis acima de {reais(REGRAS.freteGratisAcimaDe)}</li>
            <li>30 dias para trocar ou devolver, com a primeira troca grátis</li>
          </ul>
        </div>

        <div className="mt-8 border-t border-casca/15">
          <p className="py-6 text-[1.05rem]">{p.descricao}</p>
          <Dobra titulo="Detalhes" aberta><ul className="list-disc space-y-1 pl-5">{p.detalhes.map((d) => <li key={d}>{d}</li>)}<li>Modelagem {p.modelagem}</li></ul></Dobra>
          <Dobra titulo="Tecido e cuidados">
            <p>{p.composicao}. {p.tecido}.</p>
            <p className="mt-2">Lave do avesso em água fria, com cores parecidas. Seque à sombra. Passe em temperatura média. Não use alvejante.</p>
          </Dobra>
          <Dobra titulo="Prazo e frete">
            <label htmlFor="cep-produto" className="mb-1.5 block">Informe o CEP</label>
            <input id="cep-produto" inputMode="numeric" autoComplete="postal-code" value={cep} onChange={(e) => setCep(mascaraCep(e.target.value))} placeholder="00000-000" className="campo max-w-52" />
            <div aria-live="polite">{fretes.map((f) => { const v = valorFrete(f, preco); return <p key={f.id} className="mt-2 flex max-w-sm justify-between gap-4"><span>{f.nome}, {f.prazo}</span><span>{v ? reais(v) : "Grátis"}</span></p>; })}</div>
          </Dobra>
          <Dobra titulo="Dúvidas"><p>Escreva para {LOJA.email} ou chame no WhatsApp {LOJA.whatsapp}. {LOJA.horario}.</p></Dobra>
        </div>
      </div>

      <AnimatePresence>
        {fixa && (
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.45, ease: CURVA }} className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-casca/15 bg-osso p-3 lg:hidden">
            <p className="min-w-0 flex-1 leading-tight"><span className="block truncate font-medium">{p.nome}</span><span className="text-sm">{reais(preco)}{tamanho && `, ${tamanho}`}</span></p>
            <button type="button" onClick={comprar} className="botao min-h-12! px-5!">{estado ? rotulo : tamanho ? "Adicionar" : "Escolher tamanho"}</button>
          </motion.div>
        )}
      </AnimatePresence>

      <Gaveta aberta={guia} fechar={() => setGuia(false)} tipo="janela" rotulo="Guia de medidas">
        <div className="p-6 sm:p-10">
          <div className="mb-6 flex items-center justify-between"><h2 className="text-3xl">Guia de medidas</h2><button type="button" onClick={() => setGuia(false)} aria-label="Fechar guia" className="-mr-2 grid size-11 place-items-center"><Fechar /></button></div>
          <TabelaMedidas tipo={p.categoria} />
        </div>
      </Gaveta>
    </div>
  );
}

function Dobra({ titulo, children, aberta = false }: { titulo: string; children: React.ReactNode; aberta?: boolean }) {
  const [a, setA] = useState(aberta);
  const id = `dobra-${titulo.split(" ")[0].toLowerCase()}`;
  return (
    <div className="border-t border-casca/15">
      <button type="button" aria-expanded={a} aria-controls={id} onClick={() => setA(!a)} className="flex w-full items-center justify-between py-4 text-left font-titulo text-xl">
        {titulo}
        <span aria-hidden className="relative size-4"><span className="absolute left-0 top-1/2 h-px w-4 bg-current" /><span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-500 ease-avelar ${a ? "scale-y-0" : ""}`} /></span>
      </button>
      <motion.div id={id} initial={false} animate={{ height: a ? "auto" : 0, visibility: a ? "visible" : "hidden" }} transition={{ duration: 0.5, ease: CURVA, visibility: { delay: a ? 0 : 0.5, duration: 0 } }} className="overflow-hidden">
        <div className="px-1 pb-6">{children}</div>
      </motion.div>
    </div>
  );
}
