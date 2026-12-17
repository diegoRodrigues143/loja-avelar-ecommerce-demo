import type { CorId } from "./cores";

export type Modelagem = "Regular" | "Oversized" | "Slim" | "Heavy cotton" | "Reta" | "Ampla" | "Cônica";
export type Linha = "camisetas" | "jeans" | "sarja" | "cargo";

export interface Produto {
  /** Também é o nome da pasta em /public/produtos */
  id: string;
  slug: string;
  nome: string;
  categoria: "camisetas" | "calcas";
  linha: Linha;
  modelagem: Modelagem;
  /** Preços em centavos */
  preco: number;
  precoPromocional?: number;
  resumo: string;
  descricao: string;
  detalhes: string[];
  composicao: string;
  tecido: string;
  cores: CorId[];
  tamanhos: string[];
  /** AAAA-MM-DD, usado em Novidades */
  lancamento: string;
  /** Unidades vendidas (fictício), usado em Mais vendidos */
  vendas: number;
  destaque?: boolean;
  /** ids de peças que formam um conjunto com esta */
  combina: string[];
}

const LETRAS = ["P", "M", "G", "GG", "XGG"];
const NUMEROS = ["38", "40", "42", "44", "46", "48"];

type Base = Omit<Produto, "categoria" | "tamanhos" | "slug">;
const camiseta = (p: Omit<Base, "linha">): Produto => ({ ...p, slug: `camiseta-${p.id}`, categoria: "camisetas", linha: "camisetas", tamanhos: LETRAS });
const calca = (p: Base): Produto => ({ ...p, slug: p.linha === "jeans" ? p.id : `calca-${p.id}`, categoria: "calcas", tamanhos: NUMEROS });

export const PRODUTOS: Produto[] = [
  camiseta({
    id: "essencial", nome: "Camiseta Essencial", modelagem: "Regular", preco: 14900,
    resumo: "A camiseta de todos os dias, sem nada a mais.",
    descricao: "Começamos por ela. Corte reto que acompanha o corpo sem apertar, gola firme e um algodão macio desde a primeira lavagem. É a peça que você veste sem pensar e que resolve o resto do dia.",
    detalhes: ["Gola em ribana de 2 cm", "Costura reforçada de ombro a ombro", "Barra com pesponto duplo", "Pré-encolhida"],
    composicao: "100% algodão penteado", tecido: "Meia malha de 180 g/m², toque macio",
    cores: ["branco", "preto", "off-white", "cinza", "marinho", "oliva", "vinho", "marrom"],
    lancamento: "2026-03-10", vendas: 1840, destaque: true, combina: ["jeans-reto", "chino-reta"],
  }),
  camiseta({
    id: "pesada", nome: "Camiseta Pesada 240", modelagem: "Heavy cotton", preco: 18900,
    resumo: "Algodão encorpado que mantém a forma.",
    descricao: "O peso do tecido é o que faz a diferença. Com 240 g/m², ela cai reta, não marca e não fica transparente, nem no branco. A gola larga continua no lugar depois de muitas lavagens.",
    detalhes: ["Gola em ribana dupla de 2,5 cm", "Não fica transparente", "Corte reto e estruturado", "Pré-encolhida"],
    composicao: "100% algodão de fibra longa", tecido: "Meia malha pesada de 240 g/m²",
    cores: ["off-white", "branco", "preto", "avela", "copa", "grafite", "vinho"],
    lancamento: "2026-05-18", vendas: 2210, destaque: true, combina: ["pregas", "jeans-amplo"],
  }),
  camiseta({
    id: "atelie", nome: "Camiseta Oversized Ateliê", modelagem: "Oversized", preco: 19900,
    resumo: "Ombro caído, volume medido.",
    descricao: "Ampla sem parecer um tamanho errado. O ombro desce na medida, a manga ganha largura e o comprimento fica no lugar certo. Use com calça reta para equilibrar.",
    detalhes: ["Ombro deslocado", "Manga ampla até perto do cotovelo", "Gola fechada", "Escolha seu tamanho habitual"],
    composicao: "100% algodão", tecido: "Meia malha de 220 g/m²",
    cores: ["areia", "off-white", "preto", "marrom", "cinza", "oliva"],
    lancamento: "2026-09-04", vendas: 1560, destaque: true, combina: ["cargo-reta", "jeans-reto"],
  }),
  camiseta({
    id: "pima", nome: "Camiseta Slim Pima", modelagem: "Slim", preco: 16900,
    resumo: "Fina, lisa e rente ao corpo.",
    descricao: "Algodão pima tem fibra mais longa, e por isso a superfície fica lisa e com leve brilho. O corte acompanha o corpo e funciona sozinho ou por baixo de um blazer.",
    detalhes: ["Gola fina de 1,5 cm", "Costuras planas", "Corte ajustado no tronco e na manga"],
    composicao: "94% algodão pima, 6% elastano", tecido: "Meia malha fina de 160 g/m²",
    cores: ["branco", "preto", "marinho", "cinza", "nevoa"],
    lancamento: "2026-02-02", vendas: 1120, combina: ["chino-slim", "jeans-slim"],
  }),
  camiseta({
    id: "boxy", nome: "Camiseta Boxy 300", modelagem: "Heavy cotton", preco: 22900,
    resumo: "Nossa malha mais densa, em corte quadrado.",
    descricao: "Curta, larga e firme. São 300 g/m² de algodão em um corte quadrado que termina na altura do cós. É a camiseta que substitui um moletom leve.",
    detalhes: ["Comprimento mais curto", "Gola justa em ribana pesada", "Costura lateral reforçada"],
    composicao: "100% algodão", tecido: "Malha compacta de 300 g/m²",
    cores: ["preto", "off-white", "grafite", "terracota", "copa"],
    lancamento: "2026-11-12", vendas: 640, combina: ["cargo-ampla", "jeans-amplo"],
  }),
  camiseta({
    id: "gola-alta", nome: "Camiseta Gola Alta", modelagem: "Regular", preco: 20900, precoPromocional: 17900,
    resumo: "Gola curta e firme, para dias mais formais.",
    descricao: "A gola sobe três dedos e fica de pé sozinha. Tem presença de malha e conforto de camiseta. Vai bem sob um blazer desestruturado ou com calça de pregas.",
    detalhes: ["Gola de 4 cm que não dobra", "Algodão mercerizado", "Manga curta"],
    composicao: "96% algodão, 4% elastano", tecido: "Suedine de 230 g/m²",
    cores: ["preto", "off-white", "marrom", "marinho", "vinho"],
    lancamento: "2026-06-22", vendas: 590, combina: ["pregas", "chino-reta"],
  }),
  camiseta({
    id: "gola-v", nome: "Camiseta Slim Gola V", modelagem: "Slim", preco: 15900,
    resumo: "Decote raso, corte ajustado.",
    descricao: "Um V discreto, que aparece pouco e alonga o pescoço. Feita para usar sozinha ou por baixo da camisa aberta.",
    detalhes: ["Decote V raso", "Corte ajustado", "Costuras planas"],
    composicao: "95% algodão, 5% elastano", tecido: "Meia malha de 170 g/m²",
    cores: ["branco", "preto", "cinza", "marinho"],
    lancamento: "2026-01-20", vendas: 720, combina: ["jeans-slim", "chino-slim"],
  }),
  camiseta({
    id: "manga-longa", nome: "Camiseta Manga Longa", modelagem: "Regular", preco: 21900,
    resumo: "A Essencial, com punho.",
    descricao: "O mesmo corte da Essencial em versão de meia-estação. O punho em ribana segura a manga no lugar e permite dobrar sem lacear.",
    detalhes: ["Punho em ribana de 5 cm", "Gola firme", "Pré-encolhida"],
    composicao: "100% algodão penteado", tecido: "Meia malha de 200 g/m²",
    cores: ["off-white", "preto", "marinho", "oliva", "cinza"],
    lancamento: "2026-04-15", vendas: 870, combina: ["chino-reta", "jeans-conico"],
  }),
  camiseta({
    id: "manga-longa-pesada", nome: "Manga Longa Pesada", modelagem: "Heavy cotton", preco: 25900,
    resumo: "Ampla, densa e silenciosa.",
    descricao: "Ombro caído e malha pesada, com volume de moletom e acabamento de camiseta. Uma peça só para as manhãs frias.",
    detalhes: ["Ombro deslocado", "Ribana dupla na gola", "Corte amplo"],
    composicao: "100% algodão", tecido: "Meia malha pesada de 260 g/m²",
    cores: ["areia", "grafite", "preto", "copa"],
    lancamento: "2026-10-08", vendas: 430, combina: ["cargo-ampla", "jeans-reto"],
  }),
  camiseta({
    id: "bolso", nome: "Camiseta com Bolso", modelagem: "Regular", preco: 16900,
    resumo: "Um detalhe, e só um.",
    descricao: "O bolso chapado tem a cor exata do corpo e cantos reforçados. É o único ponto de interesse em uma camiseta de resto muito simples.",
    detalhes: ["Bolso chapado com cantos reforçados", "Corte reto", "Barra com pesponto duplo"],
    composicao: "100% algodão", tecido: "Meia malha de 200 g/m²",
    cores: ["branco", "nevoa", "oliva", "avela", "marinho"],
    lancamento: "2026-08-01", vendas: 510, combina: ["cordao", "jeans-conico"],
  }),
  camiseta({
    id: "manga-ampla", nome: "Camiseta Manga Ampla", modelagem: "Oversized", preco: 20900, precoPromocional: 17900,
    resumo: "Manga até o cotovelo, caimento fluido.",
    descricao: "Malha mais leve e manga longa o bastante para encostar no cotovelo. O volume se move com você e refresca nos dias quentes.",
    detalhes: ["Manga até o cotovelo", "Malha fluida", "Corpo amplo"],
    composicao: "60% algodão, 40% modal", tecido: "Meia malha de 190 g/m²",
    cores: ["preto", "areia", "terracota", "grafite"],
    lancamento: "2026-07-14", vendas: 480, combina: ["cordao", "cargo-reta"],
  }),
  camiseta({
    id: "canelada", nome: "Camiseta Canelada", modelagem: "Slim", preco: 17900,
    resumo: "Textura vertical, quase imperceptível.",
    descricao: "Canelado fino que só aparece de perto. Estica com o corpo e volta ao lugar. Uma alternativa à camiseta lisa quando você quer textura sem estampa.",
    detalhes: ["Canelado fino vertical", "Corte ajustado", "Elasticidade natural"],
    composicao: "97% algodão, 3% elastano", tecido: "Ribana 2x2 de 210 g/m²",
    cores: ["off-white", "preto", "marrom", "oliva"],
    lancamento: "2026-10-27", vendas: 390, combina: ["pregas", "jeans-slim"],
  }),
  camiseta({
    id: "linho", nome: "Camiseta de Linho", modelagem: "Regular", preco: 22900,
    resumo: "Linho e algodão para o calor.",
    descricao: "O linho traz frescor e uma textura irregular; o algodão tira a aspereza. Amassa, e fica melhor assim.",
    detalhes: ["Textura natural do fio", "Seca rápido", "Gola com vivo do próprio tecido"],
    composicao: "55% linho, 45% algodão", tecido: "Malha flamê de 170 g/m²",
    cores: ["off-white", "areia", "nevoa", "terracota", "oliva"],
    lancamento: "2026-11-25", vendas: 350, destaque: true, combina: ["cordao", "chino-reta"],
  }),
  camiseta({
    id: "henley", nome: "Camiseta Henley", modelagem: "Regular", preco: 23900, precoPromocional: 19900,
    resumo: "Três botões e gola redonda.",
    descricao: "Herdada das camisas de remo inglesas, a henley tem abertura curta com três botões. É um passo acima da camiseta comum sem chegar à polo.",
    detalhes: ["Abertura com três botões", "Vista reforçada", "Corte reto"],
    composicao: "100% algodão", tecido: "Meia malha de 210 g/m²",
    cores: ["branco", "marinho", "avela", "vinho"],
    lancamento: "2026-05-30", vendas: 460, combina: ["chino-slim", "jeans-conico"],
  }),
  calca({
    id: "jeans-reto", linha: "jeans", nome: "Jeans Reto", modelagem: "Reta", preco: 36900,
    resumo: "Cinco bolsos e perna reta, como sempre foi.",
    descricao: "O jeans de referência. Cintura média, perna reta do quadril à barra e um denim que amacia com o uso. Sem rasgos, sem etiqueta aparente.",
    detalhes: ["Cinco bolsos", "Cintura média", "Fecho com zíper", "Sem etiqueta externa"],
    composicao: "100% algodão", tecido: "Denim de 13 oz",
    cores: ["indigo", "azul-medio", "azul-claro", "preto-lavado"],
    lancamento: "2026-03-10", vendas: 1980, destaque: true, combina: ["essencial", "pesada"],
  }),
  calca({
    id: "jeans-slim", linha: "jeans", nome: "Jeans Slim", modelagem: "Slim", preco: 34900,
    resumo: "Ajustado, com conforto para sentar.",
    descricao: "Perna estreita e um pouco de elastano, o suficiente para o dia inteiro. Lavagem uniforme, que funciona no escritório e fora dele.",
    detalhes: ["Cinco bolsos", "Perna estreita", "Elasticidade leve"],
    composicao: "98% algodão, 2% elastano", tecido: "Denim de 11 oz com elastano",
    cores: ["indigo", "preto-lavado", "azul-medio"],
    lancamento: "2026-02-18", vendas: 1230, combina: ["pima", "gola-v"],
  }),
  calca({
    id: "jeans-amplo", linha: "jeans", nome: "Jeans Amplo", modelagem: "Ampla", preco: 39900,
    resumo: "Perna larga, cintura no lugar.",
    descricao: "Cintura alta e perna larga até a barra, em denim firme o bastante para manter a linha. Combina com camisetas curtas e encorpadas.",
    detalhes: ["Cintura alta", "Perna ampla", "Barra larga"],
    composicao: "100% algodão", tecido: "Denim de 12 oz",
    cores: ["azul-claro", "indigo", "cru"],
    lancamento: "2026-11-03", vendas: 540, combina: ["boxy", "pesada"],
  }),
  calca({
    id: "jeans-conico", linha: "jeans", nome: "Jeans Cônico", modelagem: "Cônica", preco: 37900, precoPromocional: 32900,
    resumo: "Folga na coxa, barra justa.",
    descricao: "Espaço em cima, linha limpa embaixo. O corte cônico mostra o sapato e evita sobra de tecido na barra.",
    detalhes: ["Coxa com folga", "Barra estreita", "Cinco bolsos"],
    composicao: "99% algodão, 1% elastano", tecido: "Denim de 12 oz",
    cores: ["azul-medio", "preto-lavado", "indigo"],
    lancamento: "2026-06-10", vendas: 760, combina: ["manga-longa", "bolso"],
  }),
  calca({
    id: "chino-reta", linha: "sarja", nome: "Calça Chino Reta", modelagem: "Reta", preco: 34900,
    resumo: "Sarja lisa para qualquer compromisso.",
    descricao: "Frente lisa, bolso faca e sarja com toque seco. É a calça que vai da reunião ao jantar só trocando o sapato.",
    detalhes: ["Frente lisa", "Bolso faca", "Bolso traseiro embutido com botão"],
    composicao: "98% algodão, 2% elastano", tecido: "Sarja de 260 g/m²",
    cores: ["areia", "marinho", "oliva", "preto", "marrom"],
    lancamento: "2026-04-02", vendas: 1410, destaque: true, combina: ["essencial", "linho"],
  }),
  calca({
    id: "chino-slim", linha: "sarja", nome: "Calça Chino Slim", modelagem: "Slim", preco: 32900,
    resumo: "A chino, mais próxima do corpo.",
    descricao: "Mesma sarja da versão reta em uma linha mais estreita. O elastano dá conforto sem deixar o tecido brilhar.",
    detalhes: ["Frente lisa", "Perna estreita", "Bolso faca"],
    composicao: "97% algodão, 3% elastano", tecido: "Sarja de 240 g/m²",
    cores: ["areia", "grafite", "marinho", "avela"],
    lancamento: "2026-01-28", vendas: 980, combina: ["pima", "henley"],
  }),
  calca({
    id: "pregas", linha: "sarja", nome: "Calça de Pregas", modelagem: "Ampla", preco: 44900,
    resumo: "Duas pregas, vinco marcado.",
    descricao: "Alfaiataria em algodão. As pregas duplas dão espaço, o vinco alonga e a cintura alta segura tudo no lugar. Com camiseta pesada, dispensa camisa.",
    detalhes: ["Pregas duplas", "Vinco marcado", "Cintura alta"],
    composicao: "100% algodão", tecido: "Gabardine de 280 g/m²",
    cores: ["cru", "copa", "marrom", "preto"],
    lancamento: "2026-10-20", vendas: 620, destaque: true, combina: ["pesada", "gola-alta"],
  }),
  calca({
    id: "cordao", linha: "sarja", nome: "Calça com Cordão", modelagem: "Reta", preco: 32900, precoPromocional: 27900,
    resumo: "Conforto de casa, aparência de rua.",
    descricao: "Cós com elástico e cordão em uma sarja leve que não parece pijama. Para viajar, trabalhar em casa ou não escolher entre os dois.",
    detalhes: ["Cós com elástico e cordão", "Bolso faca", "Sarja lavada"],
    composicao: "70% algodão, 30% linho", tecido: "Sarja leve de 210 g/m²",
    cores: ["areia", "oliva", "grafite", "nevoa"],
    lancamento: "2026-08-19", vendas: 690, combina: ["linho", "manga-ampla"],
  }),
  calca({
    id: "cargo-reta", linha: "cargo", nome: "Calça Cargo Reta", modelagem: "Reta", preco: 38900,
    resumo: "Utilitária, sem excesso.",
    descricao: "Reduzimos a cargo ao que importa: dois bolsos laterais com aba, perna reta e nada pendurado.",
    detalhes: ["Dois bolsos laterais com aba", "Perna reta", "Costuras reforçadas"],
    composicao: "100% algodão", tecido: "Sarja pesada de 290 g/m²",
    cores: ["oliva", "preto", "areia", "marrom"],
    lancamento: "2026-09-15", vendas: 1050, destaque: true, combina: ["atelie", "pesada"],
  }),
  calca({
    id: "cargo-ampla", linha: "cargo", nome: "Calça Cargo Ampla", modelagem: "Ampla", preco: 42900,
    resumo: "Volume e bolsos com fole.",
    descricao: "Perna larga e bolsos com fole que se expandem quando precisam. O algodão encorpado sustenta o volume.",
    detalhes: ["Bolsos laterais com fole", "Perna ampla", "Cintura média"],
    composicao: "100% algodão", tecido: "Sarja pesada de 310 g/m²",
    cores: ["grafite", "oliva", "cru", "preto"],
    lancamento: "2026-11-20", vendas: 410, combina: ["boxy", "manga-longa-pesada"],
  }),
  calca({
    id: "cargo-slim", linha: "cargo", nome: "Calça Cargo Slim", modelagem: "Slim", preco: 36900, precoPromocional: 31900,
    resumo: "Bolso rente, perna ajustada.",
    descricao: "Os bolsos ficam rentes à perna e quase somem. Para quem gosta da função da cargo e da silhueta da chino.",
    detalhes: ["Bolsos rentes com aba", "Perna afunilada", "Elasticidade leve"],
    composicao: "97% algodão, 3% elastano", tecido: "Sarja de 250 g/m²",
    cores: ["preto", "marinho", "oliva"],
    lancamento: "2026-07-07", vendas: 570, combina: ["essencial", "canelada"],
  }),
];
