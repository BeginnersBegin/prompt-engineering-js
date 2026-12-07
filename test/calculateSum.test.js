const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateSum } = require("../src/calculateSum");

test("adds numbers", () => {
  assert.equal(calculateSum([1, 2, 3]), 6);
  assert.equal(calculateSum([0.5, -1.5, 10]), 9);
  assert.equal(calculateSum([42]), 42);
});

test("rejects null, undefined and non-arrays", () => {
  assert.throws(() => calculateSum(null), TypeError);
  assert.throws(() => calculateSum(undefined), TypeError);
  assert.throws(() => calculateSum("1,2,3"), TypeError);
});

test("rejects an empty array", () => {
  assert.throws(() => calculateSum([]), RangeError);
});

test("rejects non-numeric values, including NaN and Infinity", () => {
  assert.throws(() => calculateSum([1, "2", 3]), /index 1/);
  assert.throws(() => calculateSum([1, NaN]), TypeError);
  assert.throws(() => calculateSum([1, Infinity]), TypeError);
  assert.throws(() => calculateSum([1, null]), TypeError);
});
