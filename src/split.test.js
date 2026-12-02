"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill, formatMoney } = require("./split");

test("splits a bill with tip evenly", () => {
  assert.deepEqual(splitBill(100, 20, 4), { total: 120, share: 30 });
});

test("uneven shares add up to the total", () => {
  const people = 3;
  const result = splitBill(100, 0, 3);
  assert.equal(result.total, 100);
  assert.equal(result.share, 33.33);
  assert.equal(result.higherShare, 33.34);
  assert.equal(result.higherCount, 1);
  const paid =
    result.share * (people - result.higherCount) +
    result.higherShare * result.higherCount;
  assert.equal(paid, result.total);
});

test("formats money with two decimals", () => {
  assert.equal(formatMoney(30), "$30.00");
  assert.equal(formatMoney(33.33), "$33.33");
  assert.equal(formatMoney(33.34), "$33.34");
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(100), "$100.00");
  assert.equal(formatMoney(30.1), "$30.10");
});

test("the page shows money through formatMoney", () => {
  const html = require("node:fs").readFileSync(
    require("node:path").join(__dirname, "..", "index.html"),
    "utf8"
  );
  assert.match(html, /formatMoney\s*\(/);
  assert.doesNotMatch(html, /return\s+"\$"\s*\+\s*amount/);
});
