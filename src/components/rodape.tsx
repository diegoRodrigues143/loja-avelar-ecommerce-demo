import Link from "next/link";
import { LOJA } from "@/dados/loja";
import { NovidadesEmail } from "./novidades-email";
import { Simbolo } from "./logo";

const COLUNAS: [string, [string, string][]][] = [
  ["Comprar", [["Camisetas", "/colecao/camisetas"], ["Calças", "/colecao/calcas"], ["Novidades", "/colecao/novidades"], ["Mais vendidos", "/colecao/mais-vendidos"], ["Ofertas", "/colecao/ofertas"]]],
  ["Ajuda", [["Contato", "/contato"], ["Guia de medidas", "/guia-de-medidas"], ["Entregas", "/politicas/entregas"], ["Trocas e devoluções", "/politicas/trocas"], ["Meus pedidos", "/conta"]]],
  ["Avelar", [["A marca", "/a-marca"], ["Pagamento", "/politicas/pagamento"], ["Privacidade", "/politicas/privacidade"], ["Termos de uso", "/politicas/termos"]]],
];

export function Rodape() {
  return (
    <footer className="mt-28 overflow-hidden bg-copa text-osso">
      <div className="pagina grid gap-12 pb-14 pt-16 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
        <NovidadesEmail />
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
          {COLUNAS.map(([titulo, links]) => (
            <div key={titulo}>
              <h2 className="mb-3 text-xl">{titulo}</h2>
              <ul>{links.map(([nome, href]) => <li key={nome}><Link href={href} className="inline-block py-1 text-osso/85 underline-offset-4 hover:text-osso hover:underline">{nome}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="pagina grid gap-8 border-t border-osso/15 py-10 text-[0.95rem] text-osso/85 md:grid-cols-3">
        <address className="not-italic">{LOJA.email}<br />{LOJA.telefone}<br />WhatsApp {LOJA.whatsapp}<br />{LOJA.horario}</address>
        <p>{LOJA.redes.map((r) => <span key={r.nome} className="block">{r.nome}: {r.usuario}</span>)}</p>
        <div>
          <p>Formas de pagamento</p>
          <ul className="mt-2 flex flex-wrap gap-2">{["Pix", "Visa", "Mastercard", "Elo", "Boleto"].map((m) => <li key={m} className="border border-osso/30 px-3 py-1">{m}</li>)}</ul>
        </div>
      </div>
      <div className="pagina flex flex-wrap items-center justify-between gap-4 border-t border-osso/15 py-6 text-sm text-osso/80">
        <p>{LOJA.razao} {LOJA.endereco.join(". ")}. Loja de demonstração: nenhum pedido é cobrado ou enviado.</p>
        <Simbolo className="w-9" />
      </div>
    </footer>
  );
}
