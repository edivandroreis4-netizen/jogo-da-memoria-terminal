import { COLUNAS_DO_TABULEIRO } from "../config/emojis.js";

/**
 * @param {{ emoji: string, encontrada: boolean }[]} cartas
 * @param {number[]} [indicesVisiveis=[]]
 * @returns {string}
 */
export function renderizarTabuleiro(cartas, indicesVisiveis = []) {
  const linhas = ["TABULEIRO", ""];

  for (let indice = 0; indice < cartas.length; indice += 1) {
    const carta = cartas[indice];
    const estaVisivel = carta.encontrada || indicesVisiveis.includes(indice);
    const conteudo = estaVisivel
      ? centralizarEmoji(carta.emoji)
      : String(indice + 1).padStart(2, "0");

    const cartaFormatada = `[ ${conteudo} ]`;
    const linhaAtual = Math.floor(indice / COLUNAS_DO_TABULEIRO) + 2;

    linhas[linhaAtual] = `${linhas[linhaAtual] ?? ""}${cartaFormatada} `;
  }

  return linhas.map((linha) => linha.trimEnd()).join("\n");
}

/**
 * Acrescenta um pequeno espaço aos emojis mais curtos para manter o tabuleiro
 * legível em terminais modernos. A renderização pode variar conforme a fonte.
 */
function centralizarEmoji(emoji) {
  return `${emoji} `;
}
