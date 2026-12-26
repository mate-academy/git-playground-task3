const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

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

// Runs the CLI from a temporary copy, so the real notes.json is never touched.
function runCount(t, texts) {
  const root = path.join(__dirname, "..");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync(path.join(root, "lib"), path.join(dir, "lib"), { recursive: true });
  fs.copyFileSync(path.join(root, "notes.js"), path.join(dir, "notes.js"));
  const data = { nextId: texts.length + 1, notes: texts.map((text, i) => ({ id: i + 1, text })) };
  fs.writeFileSync(path.join(dir, "notes.json"), JSON.stringify(data));
  return execFileSync(process.execPath, [path.join(dir, "notes.js"), "count"], { encoding: "utf8" }).trim();
}

test("count prints how many notes there are", (t) => {
  assert.strictEqual(runCount(t, ["a", "b", "c"]), "You have 3 notes.");
});

test("count uses the singular for one note", (t) => {
  assert.strictEqual(runCount(t, ["a"]), "You have 1 note.");
});

test("count reports zero notes", (t) => {
  assert.strictEqual(runCount(t, []), "You have 0 notes.");
});
