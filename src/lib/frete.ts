import { digitos } from "./formato";

export interface OpcaoFrete {
  id: "economica" | "expressa";
  nome: string;
  prazo: string;
  /** Centavos */
  valor: number;
}

/**
 * Tabela fictícia por região do CEP.
 * INTEGRAÇÃO FUTURA: trocar por Correios, Melhor Envio ou transportadora, mantendo o retorno.
 */
export function calcularFrete(cep: string): OpcaoFrete[] {
  const d = digitos(cep);
  if (d.length !== 8) return [];
  const regiao = Number(d[0]);
  const [valor, min, max] = regiao <= 1 ? [1490, 2, 4] : regiao <= 3 ? [1990, 3, 6] : regiao >= 8 ? [2290, 4, 7] : [2990, 6, 11];
  return [
    { id: "economica", nome: "Econômica", prazo: `${min} a ${max} dias úteis`, valor },
    { id: "expressa", nome: "Expressa", prazo: `${min - 1} a ${Math.ceil(max / 2)} dias úteis`, valor: valor + 1600 },
  ];
}
