/**
 * Task 1: result of the SPECIFIC prompt.
 *
 * Calculates the sum of an array of numbers.
 *
 * @param {number[]} numbers - Array of finite numbers to add up.
 * @returns {number} The sum of all numbers.
 * @throws {TypeError} If `numbers` is null/undefined, not an array, or contains a non-numeric value.
 * @throws {RangeError} If `numbers` is an empty array.
 *
 * @example
 * calculateSum([1, 2, 3]);        // 6
 * @example
 * calculateSum([0.5, -1.5, 10]);  // 9
 */
const calculateSum = (numbers) => {
  if (numbers === null || numbers === undefined) {
    throw new TypeError("Input must be an array of numbers, got " + numbers);
  }
  if (!Array.isArray(numbers)) {
    throw new TypeError(`Input must be an array of numbers, got ${typeof numbers}`);
  }
  if (numbers.length === 0) {
    throw new RangeError("Input array must not be empty");
  }

  numbers.forEach((value, index) => {
    // typeof NaN === "number", so also require a finite value
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new TypeError(`Element at index ${index} is not a finite number: ${String(value)}`);
    }
  });

  return numbers.reduce((total, value) => total + value, 0);
};

module.exports = { calculateSum };
