/**
 * @param {{ emoji: string }[]} cartas
 * @param {number} primeiroIndice
 * @param {number} segundoIndice
 */
export function cartasFormamPar(cartas, primeiroIndice, segundoIndice) {
  return cartas[primeiroIndice].emoji === cartas[segundoIndice].emoji;
}

/**
 * @param {{ encontrada: boolean }[]} cartas
 * @param {number} primeiroIndice
 * @param {number} segundoIndice
 */
export function marcarParEncontrado(cartas, primeiroIndice, segundoIndice) {
  cartas[primeiroIndice].encontrada = true;
  cartas[segundoIndice].encontrada = true;
}

/**
 * @param {{ encontrada: boolean }[]} cartas
 */
export function todosOsParesForamEncontrados(cartas) {
  return cartas.every((carta) => carta.encontrada);
}
