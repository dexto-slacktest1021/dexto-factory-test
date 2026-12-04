"use strict";

/**
 * Clamp n to the inclusive range [min, max].
 * @param {number} n
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(n, min, max) {
  if (typeof n !== "number" || typeof min !== "number" || typeof max !== "number") {
    throw new TypeError("clamp expects numbers");
  }
  if (!Number.isFinite(n) || !Number.isFinite(min) || !Number.isFinite(max)) {
    throw new RangeError("clamp expects finite numbers");
  }
  if (min > max) {
    throw new RangeError("min must be less than or equal to max");
  }
  return Math.min(Math.max(n, min), max);
}

module.exports = { clamp };
