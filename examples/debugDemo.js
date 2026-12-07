/** Run: npm run demo */
const { withDebug } = require("../src/withDebug");

const add = withDebug((a, b) => a + b, { name: "add" });

const fetchUser = withDebug(async function fetchUser(id) {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return { id, name: "Ada" };
});

const divide = withDebug(function divide(a, b) {
  if (b === 0) throw new RangeError("Cannot divide by zero");
  return a / b;
});

const counter = {
  count: 0,
  increment: withDebug(function increment(step) {
    this.count += step; // `this` still points at counter
    return this.count;
  }),
};

(async () => {
  add(2, 3);
  await fetchUser(7);
  counter.increment(5);
  try {
    divide(1, 0);
  } catch (e) {
    console.log("Caught as expected:", e.message);
  }
})();
