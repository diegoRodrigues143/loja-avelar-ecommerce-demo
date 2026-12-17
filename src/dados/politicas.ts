/** Textos de exemplo. Antes de vender, revise com um advogado (CDC, LGPD e Decreto 7.962/2013). */
export const POLITICAS: Record<string, { titulo: string; blocos: [string, string][] }> = {
  entregas: { titulo: "Entregas", blocos: [
    ["Prazos", "O prazo aparece no produto e no checkout assim que você informa o CEP. Ele conta em dias úteis, a partir da confirmação do pagamento."],
    ["Valores", "O frete econômico é grátis em compras acima de R$ 399,00. Abaixo disso, varia de R$ 14,90 a R$ 29,90 conforme a região. A entrega expressa custa R$ 16,00 a mais que a econômica."],
    ["Acompanhamento", "Você recebe o código de rastreio por e-mail quando o pacote sai do nosso estoque."],
    ["Se algo der errado", "Pacote aberto ou danificado pode ser recusado na entrega. Avise o atendimento e enviaremos outro."]] },
  trocas: { titulo: "Trocas e devoluções", blocos: [
    ["30 dias para decidir", "Você tem 30 dias corridos depois de receber para trocar ou devolver. A lei garante 7 dias de arrependimento em compras pela internet, e nós ampliamos esse prazo."],
    ["Condições", "A peça precisa estar sem uso, sem lavagem e com a etiqueta interna."],
    ["Custo", "A primeira troca de cada pedido é grátis, e a devolução por arrependimento também."],
    ["Reembolso", "Devolvemos o valor na mesma forma de pagamento em até 10 dias úteis depois de receber a peça."]] },
  pagamento: { titulo: "Pagamento", blocos: [
    ["Pix", "Tem 5% de desconto sobre as peças. O código vale por 24 horas."],
    ["Cartão de crédito", "Visa, Mastercard e Elo em até 6 vezes sem juros, com parcela mínima de R$ 40,00."],
    ["Boleto bancário", "Vence em 3 dias. O pedido é separado depois da compensação, que leva até 2 dias úteis."],
    ["Demonstração", "Este site ainda não processa pagamentos. Nenhuma cobrança é feita."]] },
  privacidade: { titulo: "Privacidade", blocos: [
    ["O que guardamos hoje", "Nesta demonstração, sacola, favoritos e pedidos ficam só no seu navegador. Os dados do checkout passam pelo servidor para montar o pedido e não são gravados."],
    ["Serviços externos", "Ao preencher o CEP no checkout, ele é consultado no ViaCEP para completar o endereço."],
    ["Cartão", "Os dados do cartão não são enviados nem gravados."],
    ["Como apagar", "Limpe os dados do site no seu navegador para remover tudo."]] },
  termos: { titulo: "Termos de uso", blocos: [
    ["Sobre este site", "A Avelar é uma loja fictícia, criada como demonstração. Produtos, preços, estoque e contatos são exemplos."],
    ["Imagens", "As fotografias foram geradas por computador. A cor pode variar conforme a tela."],
    ["Pedidos", "Os pedidos feitos aqui são simulações e não geram cobrança, entrega ou obrigação."]] },
};
