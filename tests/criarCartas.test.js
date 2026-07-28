import test from "node:test";
import assert from "node:assert/strict";
import { criarCartas } from "../src/game/criarCartas.js";

const emojis = ["💻", "⌨️", "📱"];

test("cria duas cartas para cada emoji", () => {
  const cartas = criarCartas(emojis, () => 0.5);

  assert.equal(cartas.length, 6);

  for (const emoji of emojis) {
    const quantidade = cartas.filter((carta) => carta.emoji === emoji).length;
    assert.equal(quantidade, 2);
  }
});

test("inicia todas as cartas viradas para baixo", () => {
  const cartas = criarCartas(emojis, () => 0.5);

  assert.ok(cartas.every((carta) => carta.encontrada === false));
});

test("não aceita uma lista vazia de emojis", () => {
  assert.throws(() => criarCartas([]), /lista não vazia/);
});
