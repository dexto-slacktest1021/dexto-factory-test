"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { titleCase } = require("./title-case");

test("capitalizes each word", () => {
  assert.equal(titleCase("hello world"), "Hello World");
});

test("lowercases the rest of each word", () => {
  assert.equal(titleCase("hELLO wORLD"), "Hello World");
});

test("trims and collapses extra whitespace", () => {
  assert.equal(titleCase("  foo   bar\tbaz  "), "Foo Bar Baz");
});

test("returns an empty string for blank input", () => {
  assert.equal(titleCase(""), "");
  assert.equal(titleCase("   "), "");
});

test("handles a single word", () => {
  assert.equal(titleCase("dexto"), "Dexto");
});

test("throws when the value is not a string", () => {
  assert.throws(() => titleCase(null), TypeError);
  assert.throws(() => titleCase(12), TypeError);
});
