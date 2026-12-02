"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");
const assert = require("node:assert/strict");
const { splitBill } = require("./split");

const PEOPLE_ERROR = "People must be a whole number of at least 1.";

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

test("rejects a fractional number of people", () => {
  assert.throws(() => splitBill(100, 20, 2.5), { message: PEOPLE_ERROR });
});

test("rejects fewer than one person", () => {
  assert.throws(() => splitBill(100, 20, 0), { message: PEOPLE_ERROR });
  assert.throws(() => splitBill(100, 20, -2), { message: PEOPLE_ERROR });
});

test("the page shows the people error instead of a split", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const inline = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1];
  const out = { textContent: "" };
  const elements = {
    bill: { value: "100" },
    tip: { value: "20" },
    people: { value: "2.5" },
    go: {},
    out,
  };
  const context = {
    document: { getElementById: (id) => elements[id] },
    splitBill,
    out,
  };
  vm.createContext(context);
  vm.runInContext(inline, context);
  elements.go.onclick();
  assert.equal(out.textContent, PEOPLE_ERROR);
  assert.equal(out.textContent.includes("pays"), false);

  elements.people.value = "4";
  elements.go.onclick();
  assert.equal(out.textContent, "Each pays $30 (total $120)");
});
