const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const reais = (centavos: number) => brl.format(centavos / 100);
export const digitos = (s: string) => s.replace(/\D/g, "");
export const mascaraCep = (s: string) => digitos(s).slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
export const mascaraTelefone = (s: string) => {
  const d = digitos(s).slice(0, 11);
  if (d.length <= 2) return d;
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ""}`;
};
export const mascaraCpf = (s: string) =>
  digitos(s).slice(0, 11).replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
export const mascaraCartao = (s: string) => digitos(s).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
export const mascaraValidade = (s: string) => digitos(s).slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
