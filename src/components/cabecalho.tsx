"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type CSSProperties } from "react";
import { REGRAS } from "@/dados/loja";
import { reais } from "@/lib/formato";
import { useInterface, useLoja, usePronto } from "@/store/loja";
import { Coracao, Fechar, Lupa, Pessoa, Sacola } from "./icones";
import { Logo } from "./logo";
import { CURVA } from "./movimento";
import { Gaveta } from "./gaveta";

const MENU = [
  {
    nome: "Camisetas", href: "/colecao/camisetas",
    links: [["Regular", "/colecao/regular"], ["Oversized", "/colecao/oversized"], ["Slim", "/colecao/slim"], ["Heavy cotton", "/colecao/heavy-cotton"]],
    fotos: [["/produtos/pesada/off-white-2.webp", "Camiseta Pesada 240", "/produto/camiseta-pesada"], ["/produtos/atelie/marrom-2.webp", "Oversized Ateliê", "/produto/camiseta-atelie?cor=marrom"]],
  },
  {
    nome: "Calças", href: "/colecao/calcas",
    links: [["Jeans", "/colecao/jeans"], ["Sarja", "/colecao/sarja"], ["Cargo", "/colecao/cargo"]],
    fotos: [["/produtos/jeans-reto/indigo-2.webp", "Jeans Reto", "/produto/jeans-reto"], ["/produtos/pregas/cru-2.webp", "Calça de Pregas", "/produto/calca-pregas"]],
  },
];
const SIMPLES = [["Novidades", "/colecao/novidades"], ["Ofertas", "/colecao/ofertas"], ["A marca", "/a-marca"]];

export function Cabecalho() {
  const caminho = usePathname();
  const { painel, abrir, fechar } = useInterface();
  const pronto = usePronto();
  const quantidade = useLoja((s) => s.itens.reduce((t, i) => t + i.quantidade, 0));
  const [rolou, setRolou] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const antes = scrollY.getPrevious() ?? 0;
    setRolou(y > 40);
    if (Math.abs(y - antes) > 4) setEscondido(y > antes && y > 500);
  });

  const transparente = caminho === "/" && !rolou && sub === null;
  const n = pronto ? quantidade : 0;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-40"
        animate={{ y: escondido && sub === null ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: CURVA }}
        onMouseLeave={() => setSub(null)}
        onFocus={() => setEscondido(false)}
        onKeyDown={(e) => { if (e.key === "Escape") setSub(null); }}
      >
        <div className={`transition-colors duration-500 ${transparente ? "bg-transparent text-osso" : "bg-osso text-casca"}`}>
          <p className={`text-center text-sm transition-colors duration-500 ${transparente ? "bg-copa/40" : "bg-copa text-osso"} px-4 py-1.5`}>
            Frete grátis acima de {reais(REGRAS.freteGratisAcimaDe).replace(",00", "")} e 5% a menos no Pix
          </p>
          <div className="pagina grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center">
            <nav aria-label="Principal" className="hidden h-full items-center gap-4 whitespace-nowrap text-[0.95rem] xl:gap-7 xl:text-base lg:flex">
              {MENU.map((m, i) => (
                <Link key={m.nome} href={m.href} onMouseEnter={() => setSub(i)} onFocus={() => setSub(i)} onClick={() => setSub(null)} aria-current={caminho === m.href ? "page" : undefined} className="relative grid h-full place-items-center">
                  {m.nome}
                  {sub === i && <motion.span layoutId="marca-menu" className="absolute inset-x-0 bottom-5 h-px bg-current" transition={{ duration: 0.4, ease: CURVA }} />}
                </Link>
              ))}
              {SIMPLES.map(([nome, href]) => (
                <Link key={nome} href={href} onMouseEnter={() => setSub(null)} onFocus={() => setSub(null)} aria-current={caminho === href ? "page" : undefined} className="grid h-full place-items-center">{nome}</Link>
              ))}
            </nav>
            <button type="button" className="-ml-2 grid size-11 place-items-center lg:hidden" aria-label="Abrir menu" onClick={() => abrir("menu")}>
              <span className="grid gap-[7px]"><span className="block h-px w-6 bg-current" /><span className="block h-px w-4 bg-current" /></span>
            </button>
            <Link href="/" aria-label="Avelar, página inicial" className="px-2 py-2"><Logo className="text-[1.4rem] sm:text-[1.7rem]" /></Link>
            <div className="-mr-2 flex items-center justify-end">
              <button type="button" aria-label="Buscar" onClick={() => abrir("busca")} className="grid size-11 place-items-center"><Lupa /></button>
              <Link href="/conta" aria-label="Minha conta" className="hidden size-11 place-items-center sm:grid"><Pessoa /></Link>
              <Link href="/favoritos" aria-label="Favoritos" className="hidden size-11 place-items-center sm:grid"><Coracao /></Link>
              <button type="button" aria-label={`Abrir sacola, ${n} ${n === 1 ? "item" : "itens"}`} onClick={() => abrir("sacola")} className="relative grid size-11 place-items-center">
                <Sacola />
                <AnimatePresence>
                  {n > 0 && (
                    <motion.span key={n} initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.3, opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 18 }} className="absolute right-0.5 top-1 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-avela px-1 text-xs font-medium leading-none text-casca">
                      {n}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {sub !== null && (
            <motion.div key="sub" className="absolute inset-x-0 top-full hidden border-t border-casca/10 bg-osso text-casca lg:block" initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }} transition={{ duration: 0.55, ease: CURVA }}>
              <div key={sub} className="surge pagina grid grid-cols-[1.2fr_1fr_1fr] gap-8 py-10">
                <ul className="space-y-2 font-titulo text-3xl">
                  {[["Ver tudo", MENU[sub].href], ...MENU[sub].links].map(([nome, href]) => (
                    <li key={nome}><Link href={href} onClick={() => setSub(null)} className="inline-block transition-transform duration-500 ease-avelar hover:translate-x-3">{nome}</Link></li>
                  ))}
                </ul>
                {MENU[sub].fotos.map(([src, nome, href], i) => (
                  <Link key={src} href={href} onClick={() => setSub(null)} style={{ "--i": i + 1 } as CSSProperties}>
                    <span className="relative block aspect-[4/3] overflow-hidden bg-linho"><Image src={src} alt="" fill sizes="28vw" className="object-cover object-[50%_30%]" /></span>
                    <span className="mt-3 block">{nome}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <Gaveta aberta={painel === "menu"} fechar={fechar} tipo="gaveta esquerda" rotulo="Menu" className="bg-copa! text-osso">
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-8">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Logo className="text-xl" />
            <button type="button" onClick={fechar} aria-label="Fechar menu" className="-mr-2 grid size-11 place-items-center"><Fechar /></button>
          </div>
          {painel === "menu" && (
            <nav aria-label="Menu" className="surge mt-6 flex flex-1 flex-col">
              {MENU.map((m, i) => (
                <div key={m.nome} style={{ "--i": i } as CSSProperties} className="mb-6">
                  <Link href={m.href} onClick={fechar} className="font-titulo text-4xl">{m.nome}</Link>
                  <ul className="mt-2 flex flex-wrap gap-x-5">
                    {m.links.map(([nome, href]) => <li key={nome}><Link href={href} onClick={fechar} className="inline-block py-2 text-osso/80">{nome}</Link></li>)}
                  </ul>
                </div>
              ))}
              {SIMPLES.map(([nome, href], i) => <Link key={nome} style={{ "--i": i + 2 } as CSSProperties} href={href} onClick={fechar} className="py-1.5 font-titulo text-3xl">{nome}</Link>)}
              <div style={{ "--i": 6 } as CSSProperties} className="mt-auto grid grid-cols-2 gap-x-4 border-t border-osso/20 pt-5">
                {[["Minha conta", "/conta"], ["Favoritos", "/favoritos"], ["Contato", "/contato"], ["Trocas e entregas", "/politicas/trocas"]].map(([nome, href]) => <Link key={nome} href={href} onClick={fechar} className="py-2">{nome}</Link>)}
              </div>
            </nav>
          )}
        </div>
      </Gaveta>
    </>
  );
}
