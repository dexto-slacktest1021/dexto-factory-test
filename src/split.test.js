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

test("rejects a tip above 100 percent", () => {
  assert.deepEqual(splitBill(100, 101, 2), {
    error: "Tip cannot be more than 100%.",
  });
});

test("allows a tip of exactly 100 percent", () => {
  assert.deepEqual(splitBill(50, 100, 2), { total: 100, share: 50 });
});
