"use strict";

/** Split a bill plus tip between people so the shares add up to the total. */
function splitBill(bill, tipPercent, people) {
  if (tipPercent > 100) {
    return { error: "Tip cannot be more than 100%." };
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
