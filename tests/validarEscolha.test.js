import test from "node:test";
import assert from "node:assert/strict";
import { validarEscolha } from "../src/game/validarEscolha.js";

const cartas = [
  { encontrada: false },
  { encontrada: true },
  { encontrada: false }
];

test("aceita uma posição disponível", () => {
  assert.deepEqual(validarEscolha("1", cartas), {
    valida: true,
    indice: 0
  });
});

test("rejeita texto e entrada vazia", () => {
  assert.equal(validarEscolha("abc", cartas).valida, false);
  assert.equal(validarEscolha("", cartas).valida, false);
});

test("rejeita posição fora do tabuleiro", () => {
  assert.equal(validarEscolha("0", cartas).valida, false);
  assert.equal(validarEscolha("4", cartas).valida, false);
});

test("rejeita uma carta que já foi encontrada", () => {
  assert.equal(validarEscolha("2", cartas).valida, false);
});

test("rejeita a mesma carta duas vezes na rodada", () => {
  assert.equal(validarEscolha("1", cartas, [0]).valida, false);
});
