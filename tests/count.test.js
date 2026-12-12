const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

test("count reports the number of stored notes", (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "notes-count-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.cpSync(path.join(__dirname, "..", "lib"), path.join(directory, "lib"), { recursive: true });
  const cli = path.join(directory, "notes.js");
  fs.copyFileSync(path.join(__dirname, "..", "notes.js"), cli);
  const run = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: "utf8" }).trim();

  assert.equal(run("count"), "You have 0 notes.");
  run("add", "First note");
  run("add", "Second note");
  assert.equal(run("count"), "You have 2 notes.");
  run("delete", "1");
  assert.equal(run("count"), "You have 1 note.");
});
