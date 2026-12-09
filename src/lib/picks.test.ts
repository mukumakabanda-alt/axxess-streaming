import { test } from "node:test";
import { strict as assert } from "node:assert";
import { cosineSimilarity } from "./picks";
test("semantic ranking prefers the closest vector", () => { assert.equal(cosineSimilarity([1,0],[1,0]),1); assert.equal(cosineSimilarity([1,0],[0,1]),0); assert.ok(cosineSimilarity([1,0],[0.9,0.1]) > cosineSimilarity([1,0],[0.1,0.9])); });
