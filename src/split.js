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

/** Tip amount each person covers, in dollars, rounded to the cent. */
function tipPerPerson(bill, tipPercent, people) {
  const tipCents = Math.round(bill * tipPercent);
  return Math.round(tipCents / people) / 100;
}

if (typeof module !== "undefined") module.exports = { splitBill, tipPerPerson };
else {
  window.splitBill = splitBill;
  window.tipPerPerson = tipPerPerson;
}
