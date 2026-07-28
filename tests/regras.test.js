import test from "node:test";
import assert from "node:assert/strict";
import {
  cartasFormamPar,
  marcarParEncontrado,
  todosOsParesForamEncontrados
} from "../src/game/regras.js";

test("identifica cartas com emojis iguais", () => {
  const cartas = [
    { emoji: "💻", encontrada: false },
    { emoji: "💻", encontrada: false },
    { emoji: "📱", encontrada: false }
  ];

  assert.equal(cartasFormamPar(cartas, 0, 1), true);
  assert.equal(cartasFormamPar(cartas, 0, 2), false);
});

test("marca as duas cartas do par como encontradas", () => {
  const cartas = [
    { emoji: "💻", encontrada: false },
    { emoji: "💻", encontrada: false }
  ];

  marcarParEncontrado(cartas, 0, 1);

  assert.equal(cartas[0].encontrada, true);
  assert.equal(cartas[1].encontrada, true);
  assert.equal(todosOsParesForamEncontrados(cartas), true);
});
