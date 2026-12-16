"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { KM_PER_MILE, kmToMiles, milesToKm, formatConverted } = require("./convert");

test("converts kilometres to miles", () => {
  assert.equal(kmToMiles(1.609344), 1);
  assert.equal(kmToMiles(0), 0);
  assert.equal(kmToMiles(5), 5 / KM_PER_MILE);
});

test("converts miles to kilometres", () => {
  assert.equal(milesToKm(1), KM_PER_MILE);
  assert.equal(milesToKm(0), 0);
  assert.equal(milesToKm(2), 3.218688);
});

test("round-trips kilometres and miles", () => {
  assert.equal(milesToKm(kmToMiles(42)), 42);
  assert.equal(kmToMiles(milesToKm(10)), 10);
});

test("rounds converted amounts to two decimal places", () => {
  assert.equal(formatConverted(kmToMiles(1)), "0.62");
  assert.equal(formatConverted(milesToKm(1)), "1.61");
  assert.equal(formatConverted(0), "0.00");
});
