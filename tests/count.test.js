const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const path = require("node:path");

const store = require("../lib/store");

const NOTES_JS = path.join(__dirname, "..", "notes.js");

test("count prints how many notes are stored", () => {
  const output = execFileSync(process.execPath, [NOTES_JS, "count"], {
    encoding: "utf8",
  });
  const expected = `You have ${store.all().length} notes.\n`;
  assert.strictEqual(output, expected);
});
