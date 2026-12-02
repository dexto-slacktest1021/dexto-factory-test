"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");

// Measured in Chromium: "1234567" stops scrolling at 9ch; "9999999.99" at 12ch.
const MIN_CH_FOR_SEVEN_DIGIT_AMOUNT = 12;

test("bill input is wide enough to show a 7-digit amount", () => {
  const html = readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const rule = html.match(/#bill\s*\{([^}]*)\}/);
  assert.ok(rule, "expected a #bill style rule");
  const body = rule[1];

  const minWidth = body.match(/min-width:\s*(\d+(?:\.\d+)?)ch/);
  assert.ok(minWidth, "expected #bill min-width in ch");
  assert.ok(
    Number(minWidth[1]) >= MIN_CH_FOR_SEVEN_DIGIT_AMOUNT,
    `min-width ${minWidth[1]}ch is below ${MIN_CH_FOR_SEVEN_DIGIT_AMOUNT}ch`
  );

  const width = body.match(/(?:^|[;\s])width:\s*([^;]+)/);
  assert.ok(width, "expected an explicit #bill width");
  const declared = width[1].trim();
  if (declared.endsWith("%")) {
    assert.ok(Number.parseFloat(declared) >= 100);
  } else if (declared.endsWith("ch")) {
    assert.ok(Number.parseFloat(declared) >= MIN_CH_FOR_SEVEN_DIGIT_AMOUNT);
  } else {
    assert.fail(`unsupported #bill width: ${declared}`);
  }
});
