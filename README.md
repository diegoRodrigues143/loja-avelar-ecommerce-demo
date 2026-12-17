# Avelar: loja virtual de moda (demonstração)

> **Projeto demonstrativo de portfólio.** A marca "Avelar", os produtos, os preços, os contatos e a razão social são
> **fictícios**, e as fotos foram geradas por computador. Não é um trabalho feito para cliente e nada é cobrado:
> o pagamento é simulado.

Loja virtual completa de roupas básicas: catálogo com filtros, busca, página de produto com troca de cor, sacola,
cupons, frete por CEP e checkout com Pix ou cartão (simulado). Feita para virar uma loja real mexendo só nos arquivos
de dados e nos pontos de integração indicados abaixo.

**Demonstração online:** https://loja-avelar.vercel.app

![Página inicial](docs/capturas/01-inicio.jpg)

| | |
|---|---|
| ![Coleção com filtro](docs/capturas/03-colecao-filtro-jeans.jpg) | ![Produto](docs/capturas/04-produto.jpg) |
| ![Sacola lateral](docs/capturas/05-sacola-lateral.jpg) | ![Sacola com cupom](docs/capturas/07-sacola-cupom.jpg) |

Celular: [início](docs/capturas/10-celular-inicio.jpg) · [produto](docs/capturas/11-celular-produto.jpg) ·
[coleção](docs/capturas/12-celular-colecao.jpg) · Checkout: [página inteira](docs/capturas/08-checkout.jpg)

## Funcionalidades

- **Catálogo**: 25 produtos em coleções por linha e modelagem; filtros por linha, cor e faixa de preço combináveis,
  ordenação; os filtros ficam na URL (dá para compartilhar o link).
- **Busca** com resultados enquanto digita e página de resultados.
- **Produto**: galeria por cor (frente, vestida, detalhe), tamanho com estoque, guia de medidas, favoritos,
  "compre o conjunto".
- **Sacola** lateral e página completa: quantidade, remoção, barra de frete grátis, cupons (`BEMVINDO10`, `FRETEAVELAR`).
- **Checkout** em uma página: dados pessoais, endereço preenchido pelo CEP (ViaCEP), frete econômico ou expresso,
  Pix com 5% de desconto ou cartão em até 6x, validação de CPF, e-mail e telefone.
- **O servidor recalcula** preço, frete e desconto a cada pedido (o navegador não define o valor); os dados do cartão
  não saem do navegador.
- Páginas institucionais: a marca, contato, políticas, guia de medidas, minha conta e confirmação do pedido.
- Responsiva (390 px sem rolagem lateral), navegável por teclado, animações que respeitam "reduzir movimento",
  `noindex` para não aparecer em buscadores.

## Tecnologias

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion (animações), Zustand (sacola e favoritos),
Playwright (teste de ponta a ponta). Fotos tratadas com Python + Pillow (`scripts/tratar-fotos.py`).

## Como rodar

Requisitos: Node 20 ou mais novo.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # versão de produção
```

## Testes

```bash
npm run teste   # com a loja rodando: compra de ponta a ponta no Chrome instalado
```

O teste percorre todos os links internos, confere as fotos de todas as cores, filtros, busca, sacola, cupons,
checkout com Pix e com cartão, recusa de item inválido pelo servidor, versão de celular e console sem erros.

## Publicar na Vercel

A loja não grava nada em disco, então roda na Vercel sem ajustes: importe o repositório em
[vercel.com/new](https://vercel.com/new) (framework detectado: Next.js) e publique. Nenhuma variável de ambiente é necessária.

## Onde mexer para virar uma loja real

| Quero mudar | Arquivo |
|---|---|
| Produtos, preços (em centavos), cores de cada peça | `src/dados/produtos.ts` |
| Cores, categorias e coleções | `src/dados/cores.ts`, `src/dados/colecoes.ts` |
| Contato, frete grátis, desconto do Pix, parcelas, cupons | `src/dados/loja.ts` |
| Políticas e medidas | `src/dados/politicas.ts`, `src/dados/medidas.ts` |
| Cores e fontes da interface | `@theme` em `src/app/globals.css` |

Fotos: `public/produtos/<id>/<cor>-<n>.webp` (1 frente, 2 vestida, 3 detalhe; proporção 4:5). Para usar fotos reais,
basta gravar arquivos com os mesmos nomes.

| Serviço real | Ponto de entrada |
|---|---|
| Pagamento (Mercado Pago, Stripe) | `src/lib/pagamento/index.ts`, com o passo a passo |
| Produtos e estoque (banco, CMS) | `src/lib/catalogo.ts` |
| Frete (Correios, Melhor Envio) | `src/lib/frete.ts` |
| Gravar pedidos e enviar e-mail | `src/app/api/pedidos/route.ts` |
| Login e pedidos do cliente | `src/components/meus-pedidos.tsx` |

## Limites (o que uma loja real ainda pediria)

- Gateway de pagamento real, banco de pedidos, envio de e-mail e painel administrativo.
- Fotos reais dos produtos, CNPJ, políticas revisadas por advogado e remoção do `noindex` (`src/app/layout.tsx`).
