const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");

test("count reports how many notes there are", (t) => {
  // Run a copy of the app so the test never touches the real notes.json.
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
  assert.strictEqual(run("count"), "You have 2 notes.");
});
