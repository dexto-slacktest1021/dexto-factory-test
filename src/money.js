"use strict";

/** Format a dollar amount with a leading $ and exactly two decimal places. */
function formatMoney(amount) {
  return "$" + Number(amount).toFixed(2);
}

if (typeof module !== "undefined") module.exports = { formatMoney };
else window.formatMoney = formatMoney;
