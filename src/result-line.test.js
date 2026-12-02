"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("result line is bigger and bold", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const rule = html.match(/#out\s*\{[^}]*\}/);
  assert.ok(rule, "expected a #out style rule");
  assert.match(rule[0], /font-weight:\s*(bold|700)\b/);
  const size = rule[0].match(/font-size:\s*([0-9.]+)(px|rem)\b/);
  assert.ok(size, "expected a font-size on #out");
  const px = size[2] === "rem" ? Number(size[1]) * 16 : Number(size[1]);
  assert.ok(px > 16, "result line should be bigger than default body text");
});
