"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { foto, nomeCor, precoAtual, produtoPorId } from "@/lib/catalogo";
import { digitos, mascaraCartao, mascaraCep, mascaraCpf, mascaraTelefone, mascaraValidade, reais } from "@/lib/formato";
import { calcularFrete, type OpcaoFrete } from "@/lib/frete";
import type { Pedido, PedidoEnviado } from "@/lib/pedido";
import { calcularTotais, parcelas, valorFrete, type MetodoPagamento } from "@/lib/preco";
import { validarCliente, type DadosCliente } from "@/lib/validacao";
import { chave, useLoja, usePronto } from "@/store/loja";
import { Cadeado } from "./icones";
import { CURVA } from "./movimento";
import { CampoCupom, LinhasTotais } from "./resumo";

const VAZIO: DadosCliente = { nome: "", email: "", telefone: "", cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "", cpf: "" };
const CARTAO = { numero: "", titular: "", validade: "", cvv: "" };
type Cartao = typeof CARTAO;

function validarCartao(c: Cartao): Partial<Cartao> {
  const e: Partial<Cartao> = {};
  if (digitos(c.numero).length < 14) e.numero = "Confira o número do cartão.";
  if (c.titular.trim().length < 3) e.titular = "Informe o nome impresso no cartão.";
  const [m, a] = c.validade.split("/").map(Number);
  const hoje = new Date();
  if (!m || !a || m > 12 || 2000 + a < hoje.getFullYear() || (2000 + a === hoje.getFullYear() && m < hoje.getMonth() + 1)) e.validade = "Confira a validade.";
  if (digitos(c.cvv).length < 3) e.cvv = "3 ou 4 números.";
  return e;
}

function Campo({ id, rotulo, erro, className = "", ...r }: { id: string; rotulo: string; erro?: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem]">{rotulo}</label>
      <input id={id} name={id} aria-invalid={!!erro} aria-describedby={erro ? `${id}-erro` : undefined} className="campo" {...r} />
      {erro && <p id={`${id}-erro`} className="mt-1 text-[0.95rem] text-erro">{erro}</p>}
    </div>
  );
}

function Escolha({ ativo, nome, valor, marcar, children }: { ativo: boolean; nome: string; valor: string; marcar: () => void; children: ReactNode }) {
  return (
    <label className={`flex items-center gap-4 border bg-white px-4 py-4 transition-[border-color,box-shadow] duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${ativo ? "border-copa shadow-[inset_0_0_0_1px_var(--color-copa)]" : "border-casca/25 hover:border-casca/60"}`}>
      <input type="radio" name={nome} value={valor} checked={ativo} onChange={marcar} className="sr-only" />
      <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full border border-casca/60"><span className={`size-2.5 rounded-full bg-copa transition-transform duration-300 ease-avelar ${ativo ? "scale-100" : "scale-0"}`} /></span>
      {children}
    </label>
  );
}

export function Checkout() {
  const pronto = usePronto();
  const { itens, cupom, concluir } = useLoja();
  const roteador = useRouter();
  const [d, setD] = useState(VAZIO);
  const [cartao, setCartao] = useState(CARTAO);
  const [vistos, setVistos] = useState<Set<string>>(new Set());
  const [freteId, setFreteId] = useState<OpcaoFrete["id"]>("economica");
  const [metodo, setMetodo] = useState<MetodoPagamento>("pix");
  const [vezes, setVezes] = useState(1);
  const [enviando, setEnviando] = useState(false);
  const [falha, setFalha] = useState("");
  const [avisoCep, setAvisoCep] = useState("");
  const cepAtual = useRef("");
  const form = useRef<HTMLFormElement>(null);

  if (enviando === false && pronto && !itens.length) {
    return <div className="space-y-6 py-24"><h1 className="text-4xl">Sua sacola está vazia</h1><p>Escolha uma peça para continuar.</p><Link href="/colecao/todos" className="botao">Ver as peças</Link></div>;
  }
  if (!pronto) return <div className="mt-10 h-[70vh] animate-pulse bg-linho" role="status" aria-label="Carregando" />;

  const fretes = calcularFrete(d.cep);
  const frete = fretes.find((f) => f.id === freteId) ?? null;
  const t = calcularTotais(itens, { cupom, frete, pagamento: metodo });
  const planos = parcelas(t.total);
  const vezesAtual = Math.min(vezes, planos.length);
  const erros = validarCliente(d, metodo === "boleto");
  const errosCartao = metodo === "cartao" ? validarCartao(cartao) : {};
  const err = (k: keyof DadosCliente) => (vistos.has(k) ? erros[k] : undefined);
  const errC = (k: keyof Cartao) => (vistos.has(`cartao-${k}`) ? errosCartao[k] : undefined);
  const ver = (k: string) => setVistos((s) => new Set(s).add(k));
  const por = (k: keyof DadosCliente, f: (s: string) => string = (s) => s) => ({ id: k, value: d[k], erro: err(k), onChange: (e: { target: { value: string } }) => { const v = f(e.target.value); setD((x) => ({ ...x, [k]: v })); }, onBlur: () => { if (d[k]) ver(k); } });
  const porC = (k: keyof Cartao, f: (s: string) => string = (s) => s) => ({ id: `cartao-${k}`, value: cartao[k], erro: errC(k), onChange: (e: { target: { value: string } }) => { const v = f(e.target.value); setCartao((x) => ({ ...x, [k]: v })); }, onBlur: () => { if (cartao[k]) ver(`cartao-${k}`); } });

  /** Preenche o endereço pelo ViaCEP. Se o serviço falhar, a pessoa digita normalmente. */
  const mudarCep = async (v: string) => {
    const m = mascaraCep(v);
    setD((x) => ({ ...x, cep: m }));
    const n = digitos(m);
    if (n.length !== 8) { cepAtual.current = ""; setAvisoCep(""); return; }
    if (n === cepAtual.current) return;
    cepAtual.current = n;
    setAvisoCep("Buscando o endereço.");
    try {
      const r = await fetch(`https://viacep.com.br/ws/${n}/json/`, { signal: AbortSignal.timeout(5000) });
      const e = await r.json();
      if (cepAtual.current !== n) return;
      if (e.erro) { setAvisoCep("CEP não encontrado. Confira os números ou preencha o endereço."); return; }
      setD((x) => ({ ...x, rua: e.logradouro || x.rua, bairro: e.bairro || x.bairro, cidade: e.localidade || x.cidade, uf: e.uf || x.uf }));
      setAvisoCep("");
      document.getElementById(e.logradouro ? "numero" : "rua")?.focus();
    } catch {
      if (cepAtual.current === n) setAvisoCep("Não foi possível buscar o endereço. Preencha os campos abaixo.");
    }
  };

  const finalizar = async (e: FormEvent) => {
    e.preventDefault();
    setFalha("");
    const ruins = [...Object.keys(erros), ...Object.keys(errosCartao).map((k) => `cartao-${k}`)];
    if (ruins.length) {
      setVistos((s) => new Set([...s, ...ruins]));
      const primeiro = [...(form.current?.querySelectorAll("input") ?? [])].find((i) => ruins.includes(i.id));
      primeiro?.focus();
      return;
    }
    setEnviando(true);
    try {
      // INTEGRAÇÃO DE PAGAMENTO: aqui o SDK do gateway transforma o cartão em token.
      // Os campos do cartão nunca são enviados ao nosso servidor.
      const corpo: PedidoEnviado = { itens, cupom, freteId, pagamento: metodo, parcelas: vezesAtual, cliente: d, tokenCartao: metodo === "cartao" ? "token_de_demonstracao" : undefined };
      const r = await fetch("/api/pedidos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
      const resposta = await r.json();
      if (!r.ok) throw new Error(resposta.erro);
      const pedido = resposta as Pedido;
      concluir(pedido);
      roteador.replace(`/pedido/${pedido.numero}`);
    } catch (x) {
      setFalha(x instanceof Error && x.message && !(x instanceof TypeError) ? x.message : "Não conseguimos concluir agora. Confira a conexão e tente de novo.");
      setEnviando(false);
    }
  };

  const resumo = (
    <>
      <ul className="space-y-4">
        {itens.map((i) => {
          const p = produtoPorId(i.produtoId)!;
          return (
            <li key={chave(i)} className="grid grid-cols-[4rem_1fr_auto] items-center gap-4">
              <span className="relative block aspect-[4/5] overflow-hidden bg-linho"><Image src={foto(p, i.cor)} alt="" fill sizes="4rem" className="object-cover" /></span>
              <span className="min-w-0 leading-snug"><span className="block font-medium">{p.nome}</span><span className="text-[0.95rem]">{nomeCor(i.cor)}, {i.tamanho}, {i.quantidade} un.</span></span>
              <span className="tabular-nums">{reais(precoAtual(p) * i.quantidade)}</span>
            </li>
          );
        })}
      </ul>
      <CampoCupom />
      <LinhasTotais t={t} semFrete="Informe o CEP" />
    </>
  );

  return (
    <div className="grid gap-10 pt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pt-12">
      <details className="group border-y border-casca/20 py-1 lg:hidden">
        <summary className="flex list-none items-center justify-between py-3"><span className="underline underline-offset-4"><span className="group-open:hidden">Ver resumo do pedido</span><span className="hidden group-open:inline">Ocultar resumo</span></span><span className="font-titulo text-xl tabular-nums">{reais(t.total)}</span></summary>
        <div className="space-y-6 pb-6 pt-3">{resumo}</div>
      </details>

      <form ref={form} noValidate onSubmit={finalizar} className="space-y-12">
        <h1 className="text-[clamp(2.2rem,4vw,3.2rem)]">Finalizar compra</h1>
        <p className="-mt-6! bg-linho px-4 py-3">Loja de demonstração. Nada é cobrado e nenhum pedido é enviado. Use dados fictícios, principalmente no cartão.</p>

        <fieldset>
          <legend className="mb-5 font-titulo text-2xl">Seus dados</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo rotulo="E-mail" type="email" inputMode="email" autoComplete="email" className="sm:col-span-2" {...por("email")} />
            <Campo rotulo="Nome completo" autoComplete="name" {...por("nome")} />
            <Campo rotulo="Telefone com DDD" type="tel" inputMode="tel" autoComplete="tel-national" {...por("telefone", mascaraTelefone)} />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-5 font-titulo text-2xl">Entrega</legend>
          <div className="grid grid-cols-6 gap-4">
            <div className="col-span-6 sm:col-span-2">
              <Campo rotulo="CEP" inputMode="numeric" autoComplete="postal-code" {...por("cep")} onChange={(e) => void mudarCep(e.target.value)} />
            </div>
            {avisoCep && <p role="status" className="col-span-6 self-end text-[0.95rem] sm:col-span-4 sm:pb-3">{avisoCep}</p>}
            <Campo rotulo="Rua" autoComplete="address-line1" className="col-span-6 sm:col-start-1 sm:col-end-5" {...por("rua")} />
            <Campo rotulo="Número" className="col-span-2" {...por("numero")} />
            <Campo rotulo="Complemento (opcional)" autoComplete="address-line2" className="col-span-4 sm:col-span-3" {...por("complemento")} />
            <Campo rotulo="Bairro" autoComplete="address-level3" className="col-span-6 sm:col-span-3" {...por("bairro")} />
            <Campo rotulo="Cidade" autoComplete="address-level2" className="col-span-4" {...por("cidade")} />
            <Campo rotulo="Estado" autoComplete="address-level1" maxLength={2} className="col-span-2" {...por("uf", (s) => s.toUpperCase())} />
          </div>
          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Opção de entrega">
            {fretes.length ? fretes.map((f) => {
              const v = valorFrete(f, t.subtotal - t.cupom, cupom);
              return <Escolha key={f.id} nome="frete" valor={f.id} ativo={freteId === f.id} marcar={() => setFreteId(f.id)}><span className="flex-1"><span className="block font-medium">{f.nome}</span>{f.prazo}</span><span className="tabular-nums">{v ? reais(v) : "Grátis"}</span></Escolha>;
            }) : <p className="text-[0.95rem]">As opções de entrega aparecem depois do CEP.</p>}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-5 font-titulo text-2xl">Pagamento</legend>
          <div className="space-y-3" role="radiogroup" aria-label="Forma de pagamento">
            {([["pix", "Pix", "5% de desconto, aprovação na hora"], ["cartao", "Cartão de crédito", "Em até 6x sem juros"], ["boleto", "Boleto bancário", "Vence em 3 dias"]] as const).map(([id, nome, texto]) => (
              <div key={id}>
                <Escolha nome="pagamento" valor={id} ativo={metodo === id} marcar={() => setMetodo(id)}><span className="flex-1"><span className="block font-medium">{nome}</span>{texto}</span></Escolha>
                <AnimatePresence initial={false}>
                  {metodo === id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: CURVA }} className="overflow-hidden">
                      <div className="bg-linho/60 p-4">
                        {id === "pix" && <p>O código aparece na próxima tela. Você paga {reais(t.total)}{t.frete === null && " mais o frete"}.</p>}
                        {id === "boleto" && <Campo rotulo="CPF do pagador" inputMode="numeric" className="max-w-60" {...por("cpf", mascaraCpf)} />}
                        {id === "cartao" && (
                          <div className="grid grid-cols-2 gap-4">
                            <Campo rotulo="Número do cartão" inputMode="numeric" autoComplete="off" className="col-span-2" placeholder="Use um número fictício" {...porC("numero", mascaraCartao)} />
                            <Campo rotulo="Nome impresso no cartão" autoComplete="off" className="col-span-2" {...porC("titular")} />
                            <Campo rotulo="Validade" inputMode="numeric" autoComplete="off" placeholder="MM/AA" {...porC("validade", mascaraValidade)} />
                            <Campo rotulo="Código de segurança" inputMode="numeric" autoComplete="off" {...porC("cvv", (s) => digitos(s).slice(0, 4))} />
                            <div className="col-span-2">
                              <label htmlFor="parcelas" className="mb-1.5 block text-[0.95rem]">Parcelas</label>
                              <select id="parcelas" value={vezesAtual} onChange={(e) => setVezes(Number(e.target.value))} className="campo">{planos.map((x) => <option key={x.vezes} value={x.vezes}>{x.vezes}x de {reais(x.valor)} sem juros</option>)}</select>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </fieldset>

        <div>
          {falha && <p role="alert" className="mb-4 border border-erro px-4 py-3 text-erro">{falha}</p>}
          <button type="submit" disabled={enviando} className="botao w-full text-lg">
            {enviando ? <span className="flex items-center gap-3"><motion.span className="size-4 rounded-full border border-osso/40 border-t-osso" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }} /> Confirmando o pedido</span> : <><Cadeado /> Confirmar pedido, {reais(t.total)}</>}
          </button>
          <p className="mt-4 text-[0.95rem]">Ao confirmar, você aceita os <Link href="/politicas/termos" className="underline underline-offset-4">termos de uso</Link>. Troca ou devolução em até 30 dias.</p>
        </div>
      </form>

      <aside className="hidden space-y-8 self-start bg-linho/50 p-8 lg:sticky lg:top-8 lg:block" aria-label="Resumo do pedido"><h2 className="text-2xl">Resumo do pedido</h2>{resumo}</aside>
    </div>
  );
}
