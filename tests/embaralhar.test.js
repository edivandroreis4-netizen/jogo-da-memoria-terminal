import test from "node:test";
import assert from "node:assert/strict";
import { embaralhar } from "../src/game/embaralhar.js";

test("não altera o array original", () => {
  const original = [1, 2, 3, 4];
  const copia = [...original];

  embaralhar(original, () => 0);

  assert.deepEqual(original, copia);
});

test("mantém todos os elementos após o embaralhamento", () => {
  const resultado = embaralhar([1, 2, 3, 4], () => 0);

  assert.deepEqual([...resultado].sort(), [1, 2, 3, 4]);
});
