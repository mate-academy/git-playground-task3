const test = require("node:test");
const assert = require("node:assert");

const fs = require("node:fs");

const { matches, count } = require("../lib/store");

const notes = [
  { id: 1, text: "buy milk" },
  { id: 2, text: "call the bank" },
  { id: 3, text: "milk the almonds" },
];

test("search finds every note that contains the term", () => {
  const result = matches(notes, "milk");
  assert.strictEqual(result.length, 2);
});

test("search finds a single containing note", () => {
  const result = matches(notes, "bank");
  assert.strictEqual(result.length, 1);
  assert.strictEqual(result[0].id, 2);
});

test("search returns nothing when no note contains the term", () => {
  const result = matches(notes, "xyz");
  assert.strictEqual(result.length, 0);
});

test("count returns the number of notes", (t) => {
  t.mock.method(fs, "readFileSync", () => JSON.stringify({ nextId: 4, notes }));
  assert.strictEqual(count(), 3);
});

test("count returns 0 when there are no notes", (t) => {
  t.mock.method(fs, "readFileSync", () => JSON.stringify({ nextId: 1, notes: [] }));
  assert.strictEqual(count(), 0);
});
