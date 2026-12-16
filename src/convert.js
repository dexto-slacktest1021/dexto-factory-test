"use strict";

/** International mile, exactly 1.609344 kilometres. */
const KM_PER_MILE = 1.609344;

/** Convert kilometres to miles. */
function kmToMiles(km) {
  return km / KM_PER_MILE;
}

/** Convert miles to kilometres. */
function milesToKm(miles) {
  return miles * KM_PER_MILE;
}

/** Round a converted amount for display, to two decimal places. */
function formatConverted(amount) {
  return amount.toFixed(2);
}

const api = { KM_PER_MILE, kmToMiles, milesToKm, formatConverted };

if (typeof module !== "undefined") module.exports = api;
else window.unitConvert = api;
