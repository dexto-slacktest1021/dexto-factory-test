"use strict";

/** Return pct percent of value. */
function percentOf(value, pct) {
  return (value * pct) / 100;
}

const api = { percentOf };

if (typeof module !== "undefined") module.exports = api;
else window.percentCalc = api;
