"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill } = require("./split");

test("splits a bill with tip evenly", () => {
  assert.deepEqual(splitBill(100, 20, 4), { total: 120, share: 30 });
});
