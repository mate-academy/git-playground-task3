const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const FILE = path.join(ROOT, "notes.json");

function run(...args) {
  return execFileSync("node", [path.join(ROOT, "notes.js"), ...args], { encoding: "utf8" }).trim();
}

test("count reports how many notes there are", (t) => {
  const backup = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8") : null;
  t.after(() => {
    if (backup === null) fs.rmSync(FILE, { force: true });
    else fs.writeFileSync(FILE, backup);
  });

  fs.writeFileSync(FILE, JSON.stringify({ nextId: 1, notes: [] }));
  assert.strictEqual(run("count"), "You have 0 notes.");

  run("add", "buy milk");
  assert.strictEqual(run("count"), "You have 1 note.");

  run("add", "call the bank");
  run("add", "walk the dog");
  assert.strictEqual(run("count"), "You have 3 notes.");
});
