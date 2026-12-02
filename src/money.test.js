"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { formatMoney } = require("./money");

test("shows money with two decimals", () => {
  assert.equal(formatMoney(30), "$30.00");
  assert.equal(formatMoney(30.1), "$30.10");
  assert.equal(formatMoney(33.33), "$33.33");
  assert.equal(formatMoney(33.34), "$33.34");
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(100), "$100.00");
});

test("the page formats amounts through formatMoney", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /src\/money\.js/);
  assert.match(html, /formatMoney\(/);
  assert.doesNotMatch(html, /return "\$" \+ amount/);
});
