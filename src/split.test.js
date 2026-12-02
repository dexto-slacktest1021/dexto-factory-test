"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill } = require("./split");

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

test("refuses zero people instead of dividing", () => {
  assert.throws(() => splitBill(100, 20, 0), /People must be greater than zero/);
});

test("refuses negative people instead of dividing", () => {
  assert.throws(() => splitBill(100, 20, -2), /People must be greater than zero/);
});

test("the page shows the people error instead of Infinity", () => {
  const html = require("node:fs").readFileSync(
    require("node:path").join(__dirname, "..", "index.html"),
    "utf8"
  );
  assert.match(html, /catch\s*\(\s*err\s*\)/);
  assert.match(html, /err\.message/);
  assert.doesNotMatch(html, /Infinity/);
});
