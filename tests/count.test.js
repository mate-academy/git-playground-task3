const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const dataFile = path.join(root, "notes.json");

function run(...args) {
  return execFileSync("node", ["notes.js", ...args], { cwd: root, encoding: "utf8" }).trim();
}

test("count reports the number of notes", () => {
  const backup = fs.existsSync(dataFile) ? fs.readFileSync(dataFile) : null;
  try {
    fs.rmSync(dataFile, { force: true });
    assert.strictEqual(run("count"), "You have 0 notes.");
    run("add", "one");
    assert.strictEqual(run("count"), "You have 1 note.");
    run("add", "two");
    run("add", "three");
    assert.strictEqual(run("count"), "You have 3 notes.");
  } finally {
    if (backup) fs.writeFileSync(dataFile, backup);
    else fs.rmSync(dataFile, { force: true });
  }
});
