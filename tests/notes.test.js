const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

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

test("count prints the number of notes", (t) => {
  // Run a copy of the app so the real notes.json is never touched.
  const root = path.join(__dirname, "..");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-cli-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync(path.join(root, "lib"), path.join(dir, "lib"), { recursive: true });
  fs.copyFileSync(path.join(root, "notes.js"), path.join(dir, "notes.js"));

  const run = (...args) =>
    execFileSync(process.execPath, [path.join(dir, "notes.js"), ...args], {
      cwd: dir,
      encoding: "utf8",
    }).trim();

  assert.strictEqual(run("count"), "You have 0 notes.");
  run("add", "buy milk");
  run("add", "call the bank");
  assert.strictEqual(run("count"), "You have 2 notes.");
});
