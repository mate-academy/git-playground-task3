const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");

test("count prints the number of saved notes", (t) => {
  // Run a copy of the app so the real notes.json is never touched.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.copyFileSync(path.join(root, "notes.js"), path.join(dir, "notes.js"));
  fs.cpSync(path.join(root, "lib"), path.join(dir, "lib"), { recursive: true });

  const run = (...args) =>
    execFileSync(process.execPath, [path.join(dir, "notes.js"), ...args], {
      encoding: "utf8",
    }).trim();

  assert.strictEqual(run("count"), "You have 0 notes.");
  run("add", "buy milk");
  assert.strictEqual(run("count"), "You have 1 note.");
  run("add", "call the bank");
  run("add", "water the plants");
  assert.strictEqual(run("count"), "You have 3 notes.");
});
