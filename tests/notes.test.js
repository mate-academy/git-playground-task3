const test = require("node:test");
const assert = require("node:assert");

const { matches } = require("../lib/store");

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

test("count returns the number of stored notes", () => {
  const fs = require("fs");
  const path = require("path");
  const file = path.join(__dirname, "..", "notes.json");
  const backup = fs.existsSync(file) ? fs.readFileSync(file) : null;
  try {
    fs.writeFileSync(file, JSON.stringify({ nextId: 3, notes: notes.slice(0, 2) }));
    assert.strictEqual(require("../lib/store").count(), 2);
  } finally {
    if (backup === null) fs.rmSync(file, { force: true });
    else fs.writeFileSync(file, backup);
  }
});
