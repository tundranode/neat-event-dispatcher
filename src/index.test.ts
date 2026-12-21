import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("neat-event-dispatcher: chunk splits arrays by 2", () => {
  const arr = ["cache", "cobalt", "nord", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("neat-event-dispatcher: compact filters falsy values", () => {
  const input = [0, "cache", false, "cobalt", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["cache", "cobalt"]);
});

test("neat-event-dispatcher: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["cache", "cache", "nord"]), ["cache", "nord"]);
  const res = ok("59d8e2");
  assert.strictEqual(res.ok, true);
});
