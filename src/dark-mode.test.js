"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("the page follows the system dark mode setting", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /color-scheme:\s*light dark/);
  assert.match(html, /@media\s*\(\s*prefers-color-scheme:\s*dark\s*\)/);
  assert.match(html, /background:\s*#121212/);
  assert.doesNotMatch(html, /class=["']dark["']/);
});
