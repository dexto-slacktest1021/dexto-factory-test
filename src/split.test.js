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

test("rejects a negative tip instead of shrinking the bill", () => {
  assert.deepEqual(splitBill(100, -20, 2), {
    error: "Tip cannot be negative.",
  });
});

test("allows a tip of zero", () => {
  assert.deepEqual(splitBill(100, 0, 2), { total: 100, share: 50 });
});

test("rejects a tip typed as -0", () => {
  assert.deepEqual(splitBill(100, "-0", 2), {
    error: "Tip cannot be negative.",
  });
});

test("rejects a tip typed with a leading minus and spaces", () => {
  assert.deepEqual(splitBill(100, " -5", 2), {
    error: "Tip cannot be negative.",
  });
});

test("allows a zero tip typed with spaces", () => {
  assert.deepEqual(splitBill(100, " 0", 2), { total: 100, share: 50 });
});

test("the page shows a negative tip error instead of a reduced share", () => {
  const html = require("node:fs").readFileSync(
    require("node:path").join(__dirname, "..", "index.html"),
    "utf8"
  );
  assert.match(html, /if\s*\(\s*r\.error\s*\)/);
  assert.match(html, /out\.textContent\s*=\s*r\.error/);
  assert.match(html, /id="tip"[^>]*type="text"/);
  assert.match(
    html,
    /splitBill\(\s*Number\(document\.getElementById\("bill"\)\.value\),\s*document\.getElementById\("tip"\)\.value,/
  );
  assert.doesNotMatch(html, /Number\(document\.getElementById\("tip"\)\.value\)/);
});
