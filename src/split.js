"use strict";

/** A typed minus counts, including "-0" and a minus after spaces such as " -5". */
function tipIsNegative(tipPercent) {
  if (typeof tipPercent === "string" && tipPercent.trim().startsWith("-")) {
    return true;
  }
  const tip = typeof tipPercent === "string" ? Number(tipPercent) : tipPercent;
  return Object.is(tip, -0) || tip < 0;
}

/** Split a bill plus tip between people so the shares add up to the total. */
function splitBill(bill, tipPercent, people) {
  if (tipIsNegative(tipPercent)) {
    return { error: "Tip cannot be negative." };
  }
  const tip = typeof tipPercent === "string" ? Number(tipPercent) : tipPercent;
  const totalCents = Math.round(bill * (1 + tip / 100) * 100);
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
