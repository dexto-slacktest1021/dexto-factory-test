"use strict";

/**
 * Capitalize the first letter of each whitespace-separated word.
 * The rest of each word is lowercased. Extra whitespace is collapsed.
 * @param {string} s
 * @returns {string}
 */
function titleCase(s) {
  if (typeof s !== "string") {
    throw new TypeError("titleCase expects a string");
  }
  const words = s.trim().split(/\s+/).filter((word) => word.length > 0);
  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

module.exports = { titleCase };
