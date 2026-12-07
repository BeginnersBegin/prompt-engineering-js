/**
 * Challenge: debug helper utility.
 *
 * Wraps any function so each call logs its name and arguments, how long it
 * took, and the return value, or the error it threw. Works for synchronous
 * functions, async functions, and plain functions that return a Promise.
 */

/** Safely turns arguments/results into a short log string (handles circular objects). */
const formatValue = (value) => {
  if (typeof value === "function") return `[Function ${value.name || "anonymous"}]`;
  if (typeof value === "bigint") return `${value}n`;
  if (value === undefined) return "undefined";
  try {
    const seen = new WeakSet();
    const text = JSON.stringify(value, (key, v) => {
      if (typeof v === "bigint") return `${v}n`;
      if (typeof v === "object" && v !== null) {
        if (seen.has(v)) return "[Circular]";
        seen.add(v);
      }
      return v;
    });
    return text && text.length > 200 ? `${text.slice(0, 200)}…` : text;
  } catch {
    return String(value);
  }
};

const isThenable = (value) =>
  value !== null && (typeof value === "object" || typeof value === "function") &&
  typeof value.then === "function";

/**
 * Wraps a function with execution logging and timing.
 *
 * @template {(...args: any[]) => any} F
 * @param {F} fn - The function to wrap.
 * @param {object} [options]
 * @param {string} [options.name] - Label for the logs (defaults to fn.name, or "anonymous").
 * @param {{log: Function, error: Function}} [options.logger=console] - Where to write logs.
 * @returns {F} A wrapped function with the same arguments and return value.
 *   Errors are logged and rethrown unchanged; for async functions the returned
 *   Promise rejects with the original error.
 *
 * @example Synchronous
 * const add = withDebug((a, b) => a + b, { name: "add" });
 * add(2, 3);
 * // Calling add with args: [2,3]
 * // add returned 5 in 0.02 ms
 *
 * @example Asynchronous
 * const fetchUser = withDebug(async function fetchUser(id) { return { id, name: "Ada" }; });
 * await fetchUser(7);
 * // Calling fetchUser with args: [7]
 * // fetchUser resolved {"id":7,"name":"Ada"} in 0.15 ms
 * // (an anonymous arrow function would be logged as "anonymous" unless options.name is given)
 */
const withDebug = (fn, { name, logger = console } = {}) => {
  if (typeof fn !== "function") {
    throw new TypeError(`withDebug expects a function, got ${typeof fn}`);
  }
  const label = name || fn.name || "anonymous";

  // A regular function (not an arrow) so `this` is passed through to fn,
  // which keeps object methods working when wrapped.
  const wrapped = function (...args) {
    logger.log(`Calling ${label} with args: ${formatValue(args)}`);
    const start = performance.now();
    const elapsed = () => `${(performance.now() - start).toFixed(2)} ms`;

    const logError = (error) =>
      logger.error(`${label} threw after ${elapsed()}: ${error && error.stack ? error.stack : error}`);

    let result;
    try {
      result = fn.apply(this, args);
    } catch (error) {
      logError(error);
      throw error; // rethrow the original error unchanged
    }

    // Async: time until the Promise settles, not until it is returned
    if (isThenable(result)) {
      return Promise.resolve(result).then(
        (value) => {
          logger.log(`${label} resolved ${formatValue(value)} in ${elapsed()}`);
          return value;
        },
        (error) => {
          logError(error);
          throw error;
        },
      );
    }

    logger.log(`${label} returned ${formatValue(result)} in ${elapsed()}`);
    return result;
  };

  // Keep the original name and arity visible to other code
  Object.defineProperty(wrapped, "name", { value: label });
  Object.defineProperty(wrapped, "length", { value: fn.length });
  return wrapped;
};

module.exports = { withDebug, formatValue };
