import readlineSync from "readline-sync";
import {
  EMOJIS_TECNOLOGIA,
  LIMITE_DE_ERROS_CONSECUTIVOS,
  TOTAL_DE_PARES
} from "../config/emojis.js";
import { criarCartas } from "./criarCartas.js";
import { renderizarTabuleiro } from "./renderizarTabuleiro.js";
import { validarEscolha } from "./validarEscolha.js";
import {
  cartasFormamPar,
  marcarParEncontrado,
  todosOsParesForamEncontrados
} from "./regras.js";
import { aguardarEnter, limparTerminal } from "../utils/terminal.js";

export function executarPartida() {
  const cartas = criarCartas(EMOJIS_TECNOLOGIA);
  let paresEncontrados = 0;
  let errosConsecutivos = 0;
  let tentativas = 0;

  while (true) {
    exibirJogo(cartas, [], paresEncontrados, errosConsecutivos, tentativas);

    const primeiroIndice = solicitarCarta(cartas, [], "Escolha a primeira carta");

    exibirJogo(
      cartas,
      [primeiroIndice],
      paresEncontrados,
      errosConsecutivos,
      tentativas
    );

    const segundoIndice = solicitarCarta(
      cartas,
      [primeiroIndice],
      "Escolha a segunda carta"
    );

    tentativas += 1;
    const encontrouPar = cartasFormamPar(
      cartas,
      primeiroIndice,
      segundoIndice
    );

    if (encontrouPar) {
      marcarParEncontrado(cartas, primeiroIndice, segundoIndice);
      paresEncontrados += 1;
      errosConsecutivos = 0;
    } else {
      errosConsecutivos += 1;
    }

    exibirJogo(
      cartas,
      [primeiroIndice, segundoIndice],
      paresEncontrados,
      errosConsecutivos,
      tentativas
    );

    if (encontrouPar) {
      console.log("\nPar encontrado!");

      if (todosOsParesForamEncontrados(cartas)) {
        mostrarVitoria(tentativas);
        return { resultado: "vitoria", tentativas, paresEncontrados };
      }
    } else {
      console.log("\nAs cartas não combinam.");

      if (errosConsecutivos >= LIMITE_DE_ERROS_CONSECUTIVOS) {
        mostrarDerrota(paresEncontrados, tentativas);
        return { resultado: "derrota", tentativas, paresEncontrados };
      }
    }

    aguardarEnter();
  }
}

function solicitarCarta(cartas, indicesSelecionados, titulo) {
  while (true) {
    const entrada = readlineSync.question(
      `\n${titulo} (1 a ${cartas.length}): `
    );
    const resultado = validarEscolha(entrada, cartas, indicesSelecionados);

    if (resultado.valida) {
      return resultado.indice;
    }

    console.log(`Entrada inválida: ${resultado.mensagem}`);
  }
}

function exibirJogo(
  cartas,
  indicesVisiveis,
  paresEncontrados,
  errosConsecutivos,
  tentativas
) {
  limparTerminal();
  console.log("========================================");
  console.log("       JOGO DA MEMÓRIA — TECNOLOGIA");
  console.log("========================================\n");
  console.log(renderizarTabuleiro(cartas, indicesVisiveis));
  console.log(`\nPares encontrados: ${paresEncontrados}/${TOTAL_DE_PARES}`);
  console.log(
    `Erros consecutivos: ${errosConsecutivos}/${LIMITE_DE_ERROS_CONSECUTIVOS}`
  );
  console.log(`Tentativas: ${tentativas}`);
}

function mostrarVitoria(tentativas) {
  console.log("\n========================================");
  console.log("              VOCÊ VENCEU!");
  console.log("========================================");
  console.log(`Você encontrou os ${TOTAL_DE_PARES} pares.`);
  console.log(`Total de tentativas: ${tentativas}.`);
}

function mostrarDerrota(paresEncontrados, tentativas) {
  console.log("\n========================================");
  console.log("               FIM DE JOGO");
  console.log("========================================");
  console.log(
    `Você chegou a ${LIMITE_DE_ERROS_CONSECUTIVOS} erros consecutivos.`
  );
  console.log(`Pares encontrados: ${paresEncontrados}/${TOTAL_DE_PARES}.`);
  console.log(`Total de tentativas: ${tentativas}.`);
}
