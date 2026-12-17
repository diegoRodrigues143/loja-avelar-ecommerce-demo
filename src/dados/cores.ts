/** Cores da coleção. `hex` é a amostra na interface e também a cor usada ao tratar as fotos. */
export const CORES = {
  branco: { nome: "Branco", hex: "#f7f7f4", familia: "Claros" },
  "off-white": { nome: "Off-white", hex: "#ebe5d8", familia: "Claros" },
  areia: { nome: "Areia", hex: "#cdbb9c", familia: "Terrosos" },
  avela: { nome: "Avelã", hex: "#a9825c", familia: "Terrosos" },
  marrom: { nome: "Marrom", hex: "#5a4233", familia: "Terrosos" },
  terracota: { nome: "Terracota", hex: "#96543d", familia: "Terrosos" },
  vinho: { nome: "Vinho", hex: "#55202b", familia: "Profundos" },
  oliva: { nome: "Verde-oliva", hex: "#5b6045", familia: "Profundos" },
  copa: { nome: "Verde-copa", hex: "#2a3b33", familia: "Profundos" },
  nevoa: { nome: "Azul-névoa", hex: "#8d9db0", familia: "Frios" },
  marinho: { nome: "Azul-marinho", hex: "#232d45", familia: "Profundos" },
  cinza: { nome: "Cinza", hex: "#9a9b9b", familia: "Frios" },
  grafite: { nome: "Grafite", hex: "#47484a", familia: "Frios" },
  preto: { nome: "Preto", hex: "#1c1c1d", familia: "Profundos" },
  indigo: { nome: "Índigo escuro", hex: "#26344f", familia: "Jeans" },
  "azul-medio": { nome: "Azul médio", hex: "#4f6c93", familia: "Jeans" },
  "azul-claro": { nome: "Azul claro", hex: "#93a9c2", familia: "Jeans" },
  "preto-lavado": { nome: "Preto lavado", hex: "#333436", familia: "Jeans" },
  cru: { nome: "Cru", hex: "#ddd3bf", familia: "Claros" },
} as const;

export type CorId = keyof typeof CORES;
