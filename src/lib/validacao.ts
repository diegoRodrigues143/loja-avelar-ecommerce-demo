import { digitos } from "./formato";

export const emailValido = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

export function cpfValido(s: string) {
  const d = digitos(s);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dv = (n: number) => {
    let t = 0;
    for (let i = 0; i < n; i++) t += Number(d[i]) * (n + 1 - i);
    return ((t * 10) % 11) % 10;
  };
  return dv(9) === Number(d[9]) && dv(10) === Number(d[10]);
}

export interface DadosCliente {
  nome: string;
  email: string;
  telefone: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  cpf: string;
}
export type ErrosCliente = Partial<Record<keyof DadosCliente, string>>;

/** Regras usadas no formulário e repetidas no servidor. Devolve só os campos com erro. */
export function validarCliente(d: DadosCliente, exigeCpf: boolean): ErrosCliente {
  const e: ErrosCliente = {};
  if (d.nome.trim().split(/\s+/).length < 2) e.nome = "Informe nome e sobrenome.";
  if (!emailValido(d.email)) e.email = "Confira o e-mail, por exemplo nome@email.com.";
  if (digitos(d.telefone).length < 10) e.telefone = "Informe o telefone com DDD.";
  if (digitos(d.cep).length !== 8) e.cep = "O CEP tem 8 números.";
  if (!d.rua.trim()) e.rua = "Informe a rua.";
  if (!d.numero.trim()) e.numero = "Informe o número.";
  if (!d.bairro.trim()) e.bairro = "Informe o bairro.";
  if (!d.cidade.trim()) e.cidade = "Informe a cidade.";
  if (!/^[A-Za-z]{2}$/.test(d.uf.trim())) e.uf = "Use a sigla, como SP.";
  if (exigeCpf && !cpfValido(d.cpf)) e.cpf = "Confira os números do CPF.";
  return e;
}
