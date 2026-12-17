/** Medidas em centímetros: camiseta medida na peça, calça medida no corpo. */
export const MEDIDAS = {
  camisetas: {
    colunas: ["Tamanho", "Tórax", "Comprimento", "Ombro"],
    linhas: [["P", "100", "70", "44"], ["M", "106", "72", "46"], ["G", "112", "74", "48"], ["GG", "118", "76", "50"], ["XGG", "126", "78", "52"]],
    nota: "Medidas da peça Regular. Oversized e Heavy cotton têm cerca de 8 cm a mais no tórax. Slim tem cerca de 6 cm a menos.",
  },
  calcas: {
    colunas: ["Tamanho", "Cintura", "Quadril", "Entrepernas"],
    linhas: [["38", "78", "96", "81"], ["40", "82", "100", "82"], ["42", "86", "104", "83"], ["44", "90", "108", "84"], ["46", "94", "112", "85"], ["48", "98", "116", "85"]],
    nota: "Medidas do corpo. Entre dois tamanhos, escolha o maior nas modelagens Slim e o menor nas Amplas.",
  },
} as const;
