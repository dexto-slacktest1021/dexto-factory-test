"use strict";

/** Split a bill plus tip evenly between people. */
function splitBill(bill, tipPercent, people) {
  const total = bill * (1 + tipPercent / 100);
  const share = Math.floor((total / people) * 100) / 100;
  return { total: Math.round(total * 100) / 100, share };
}

if (typeof module !== "undefined") module.exports = { splitBill };
else window.splitBill = splitBill;
