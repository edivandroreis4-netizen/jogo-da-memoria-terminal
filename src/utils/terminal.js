import readlineSync from "readline-sync";

export function limparTerminal() {
  console.clear();
}

export function aguardarEnter(mensagem = "Pressione ENTER para continuar...") {
  readlineSync.question(`\n${mensagem}`);
}

export function perguntar(mensagem) {
  return readlineSync.question(mensagem);
}
