/**
 * Retorna uma nova lista embaralhada pelo algoritmo Fisher–Yates.
 * O array original não é alterado.
 *
 * @template T
 * @param {T[]} itens
 * @param {() => number} [gerarAleatorio=Math.random]
 * @returns {T[]}
 */
export function embaralhar(itens, gerarAleatorio = Math.random) {
  const resultado = [...itens];

  for (let indice = resultado.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(gerarAleatorio() * (indice + 1));
    [resultado[indice], resultado[indiceAleatorio]] = [
      resultado[indiceAleatorio],
      resultado[indice]
    ];
  }

  return resultado;
}
