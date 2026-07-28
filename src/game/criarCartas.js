import { embaralhar } from "./embaralhar.js";

/**
 * @typedef {Object} Carta
 * @property {number} id
 * @property {string} emoji
 * @property {boolean} encontrada
 */

/**
 * Duplica os emojis, embaralha os pares e cria o estado das cartas.
 *
 * @param {string[]} emojis
 * @param {() => number} [gerarAleatorio=Math.random]
 * @returns {Carta[]}
 */
export function criarCartas(emojis, gerarAleatorio = Math.random) {
  if (!Array.isArray(emojis) || emojis.length === 0) {
    throw new TypeError("Informe uma lista não vazia de emojis.");
  }

  const pares = [...emojis, ...emojis];
  const emojisEmbaralhados = embaralhar(pares, gerarAleatorio);

  return emojisEmbaralhados.map((emoji, indice) => ({
    id: indice + 1,
    emoji,
    encontrada: false
  }));
}
