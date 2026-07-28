/**
 * Oito símbolos tecnológicos usados como pares no jogo.
 * Cada item será duplicado durante a criação do tabuleiro.
 */
export const EMOJIS_TECNOLOGIA = Object.freeze([
  "💻", // notebook
  "🖥️", // computador de mesa
  "⌨️", // teclado
  "🖱️", // mouse
  "📱", // smartphone
  "🤖", // inteligência artificial
  "⚙️", // configurações
  "🔧"  // ferramentas
]);

export const TOTAL_DE_PARES = EMOJIS_TECNOLOGIA.length;
export const LIMITE_DE_ERROS_CONSECUTIVOS = 5;
export const COLUNAS_DO_TABULEIRO = 4;
