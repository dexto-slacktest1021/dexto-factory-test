"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("browser tab title is Tip Splitter", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const match = html.match(/<title>([^<]*)<\/title>/);
  assert.ok(match, "index.html should have a title element");
  assert.equal(match[1], "Tip Splitter");
  assert.match(html, /document\.title = "Tip Splitter"/);
});
