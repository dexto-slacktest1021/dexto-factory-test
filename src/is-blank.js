"use strict";

/**
 * True when s is null, undefined, or only whitespace.
 * @param {string | null | undefined} s
 * @returns {boolean}
 */
function isBlank(s) {
  if (s == null) return true;
  if (typeof s !== "string") {
    throw new TypeError("isBlank expects a string");
  }
  return s.trim().length === 0;
}

module.exports = { isBlank };
