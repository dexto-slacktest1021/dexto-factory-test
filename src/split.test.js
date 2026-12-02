"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill, tipPerPerson } = require("./split");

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

test("tip per person is the tip divided evenly", () => {
  assert.equal(tipPerPerson(100, 20, 4), 5);
});

test("tip per person rounds to the cent", () => {
  assert.equal(tipPerPerson(10, 10, 3), 0.33);
});
