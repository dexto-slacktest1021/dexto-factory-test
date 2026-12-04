"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { clamp } = require("./clamp");

test("returns n when it is inside the range", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test("returns min when n is below the range", () => {
  assert.equal(clamp(-3, 0, 10), 0);
});

test("returns max when n is above the range", () => {
  assert.equal(clamp(42, 0, 10), 10);
});

test("returns the bound when min and max are equal", () => {
  assert.equal(clamp(1, 4, 4), 4);
  assert.equal(clamp(9, 4, 4), 4);
});

test("throws when min is greater than max", () => {
  assert.throws(() => clamp(1, 10, 0), RangeError);
});

test("throws when an argument is not a finite number", () => {
  assert.throws(() => clamp("5", 0, 10), TypeError);
  assert.throws(() => clamp(Number.NaN, 0, 10), RangeError);
  assert.throws(() => clamp(1, Infinity, 10), RangeError);
});
