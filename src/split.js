"use strict";

/** Split a bill plus tip between people so the shares add up to the total. */
function splitBill(bill, tipPercent, people) {
  if (!Number.isInteger(people) || people < 1) {
    throw new Error("People must be a whole number of at least 1.");
  }
  const totalCents = Math.round(bill * (1 + tipPercent / 100) * 100);
  const baseCents = Math.floor(totalCents / people);
  const higherCount = totalCents - baseCents * people;
  const total = totalCents / 100;
  const share = baseCents / 100;
  if (higherCount === 0) return { total, share };
  return {
    total,
    share,
    higherShare: (baseCents + 1) / 100,
    higherCount,
  };
}

if (typeof module !== "undefined") module.exports = { splitBill };
else window.splitBill = splitBill;
