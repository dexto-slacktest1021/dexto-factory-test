"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { isBlank } = require("./is-blank");

test("treats an empty string as blank", () => {
  assert.equal(isBlank(""), true);
});

test("treats whitespace-only strings as blank", () => {
  assert.equal(isBlank("   "), true);
  assert.equal(isBlank("\t\n\r "), true);
});

test("treats null and undefined as blank", () => {
  assert.equal(isBlank(null), true);
  assert.equal(isBlank(undefined), true);
});

test("returns false for a string with non-whitespace characters", () => {
  assert.equal(isBlank("a"), false);
  assert.equal(isBlank("  hello  "), false);
});

test("throws when the value is not a string", () => {
  assert.throws(() => isBlank(0), TypeError);
  assert.throws(() => isBlank(false), TypeError);
});
