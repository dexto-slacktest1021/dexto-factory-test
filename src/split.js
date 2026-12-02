"use strict";

/** Split a bill plus tip between people so the shares add up to the total. */
function splitBill(bill, tipPercent, people) {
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

/** Always show cents, so $30 renders as $30.00. */
function formatMoney(amount) {
  if (!Number.isFinite(amount)) {
    throw new Error("Amount must be a finite number.");
  }
  const sign = amount < 0 ? "-" : "";
  return sign + "$" + Math.abs(amount).toFixed(2);
}

if (typeof module !== "undefined") module.exports = { splitBill, formatMoney };
else {
  window.splitBill = splitBill;
  window.formatMoney = formatMoney;
}
