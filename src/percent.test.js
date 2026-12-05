"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { percentOf } = require("./percent");

test("returns a percent of a value", () => {
  assert.equal(percentOf(200, 10), 20);
  assert.equal(percentOf(80, 25), 20);
  assert.equal(percentOf(50, 100), 50);
});

test("returns zero when the value or the percent is zero", () => {
  assert.equal(percentOf(0, 50), 0);
  assert.equal(percentOf(80, 0), 0);
});

test("keeps a half that is exact", () => {
  assert.equal(percentOf(1, 50), 0.5);
  assert.equal(percentOf(9, 50), 4.5);
});
