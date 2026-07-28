/**
 * Valida a posição digitada pelo jogador.
 *
 * @param {unknown} entrada
 * @param {{ encontrada: boolean }[]} cartas
 * @param {number[]} [indicesSelecionados=[]]
 * @returns {{ valida: true, indice: number } | { valida: false, mensagem: string }}
 */
export function validarEscolha(entrada, cartas, indicesSelecionados = []) {
  const valor = String(entrada ?? "").trim();

  if (!/^\d+$/.test(valor)) {
    return {
      valida: false,
      mensagem: "Digite apenas um número inteiro."
    };
  }

  const posicao = Number(valor);

  if (posicao < 1 || posicao > cartas.length) {
    return {
      valida: false,
      mensagem: `Escolha uma posição entre 1 e ${cartas.length}.`
    };
  }

  const indice = posicao - 1;

  if (cartas[indice].encontrada) {
    return {
      valida: false,
      mensagem: "Essa carta já pertence a um par encontrado."
    };
  }

  if (indicesSelecionados.includes(indice)) {
    return {
      valida: false,
      mensagem: "Escolha uma carta diferente da primeira."
    };
  }

  return { valida: true, indice };
}
