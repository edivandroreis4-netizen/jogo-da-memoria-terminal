"use strict";

const fs = require("node:fs");

/**
 * Implementação compatível com o método question() usado neste projeto.
 * Lê a entrada padrão de forma síncrona até ENTER.
 */
function question(query = "") {
  process.stdout.write(String(query));

  const bytes = [];
  const buffer = Buffer.alloc(1);

  while (true) {
    const quantidade = fs.readSync(process.stdin.fd, buffer, 0, 1, null);

    if (quantidade === 0) {
      break;
    }

    const codigo = buffer[0];

    if (codigo === 10) {
      break;
    }

    if (codigo !== 13) {
      bytes.push(codigo);
    }
  }

  return Buffer.from(bytes).toString("utf8");
}

module.exports = { question };
