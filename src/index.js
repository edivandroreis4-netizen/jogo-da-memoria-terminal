import readlineSync from "readline-sync";
import { executarPartida } from "./game/executarPartida.js";
import { limparTerminal } from "./utils/terminal.js";

function mostrarIntroducao() {
  limparTerminal();
  console.log("========================================");
  console.log("       JOGO DA MEMÓRIA — TECNOLOGIA");
  console.log("========================================\n");
  console.log("Encontre os 8 pares de emojis tecnológicos.");
  console.log("As cartas estão numeradas de 01 a 16.");
  console.log("Você perde após 5 erros consecutivos.");
  console.log("Ao encontrar um par, o contador de erros volta a zero.");
  readlineSync.question("\nPressione ENTER para começar...");
}

function desejaJogarNovamente() {
  while (true) {
    const resposta = readlineSync
      .question("\nDeseja jogar novamente? (s/n): ")
      .trim()
      .toLowerCase();

    if (["s", "sim"].includes(resposta)) {
      return true;
    }

    if (["n", "nao", "não"].includes(resposta)) {
      return false;
    }

    console.log('Resposta inválida. Digite "s" para sim ou "n" para não.');
  }
}

let continuarJogando = true;

while (continuarJogando) {
  mostrarIntroducao();
  executarPartida();
  continuarJogando = desejaJogarNovamente();
}

limparTerminal();
console.log("Obrigado por jogar!");
