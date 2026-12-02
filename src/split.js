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

/** Format an amount as dollars with exactly two decimal places. */
function formatMoney(amount) {
  const cents = Math.round(Number(amount) * 100);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return sign + "$" + Math.floor(abs / 100) + "." + String(abs % 100).padStart(2, "0");
}

if (typeof module !== "undefined") module.exports = { splitBill, formatMoney };
else {
  window.splitBill = splitBill;
  window.formatMoney = formatMoney;
}
