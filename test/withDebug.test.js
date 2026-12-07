const test = require("node:test");
const assert = require("node:assert/strict");
const { withDebug } = require("../src/withDebug");

/** Logger that records lines instead of printing them. */
const makeLogger = () => {
  const lines = { log: [], error: [] };
  return { lines, logger: { log: (m) => lines.log.push(m), error: (m) => lines.error.push(m) } };
};

test("sync: logs name, args, result and time; returns the result", () => {
  const { lines, logger } = makeLogger();
  const add = withDebug(function add(a, b) { return a + b; }, { logger });
  assert.equal(add(2, 3), 5);
  assert.equal(lines.log[0], "Calling add with args: [2,3]");
  assert.match(lines.log[1], /^add returned 5 in \d+\.\d{2} ms$/);
});

test("async: times until the Promise settles, not until it is returned", async () => {
  const { lines, logger } = makeLogger();
  const slow = withDebug(async function slow() {
    await new Promise((r) => setTimeout(r, 60));
    return "done";
  }, { logger });
  assert.equal(await slow(), "done");
  const ms = Number(lines.log[1].match(/in ([\d.]+) ms/)[1]);
  assert.ok(ms >= 50, `expected >= 50 ms, got ${ms}`);
});

test("non-async function returning a Promise is treated as async", async () => {
  const { lines, logger } = makeLogger();
  const f = withDebug(function f() { return Promise.resolve(7); }, { logger });
  assert.equal(await f(), 7);
  assert.match(lines.log[1], /^f resolved 7 in/);
});

test("sync error: logged with console.error and the ORIGINAL error rethrown", () => {
  const { lines, logger } = makeLogger();
  const original = new RangeError("boom");
  const bad = withDebug(function bad() { throw original; }, { logger });
  assert.throws(() => bad(), (e) => e === original);
  assert.match(lines.error[0], /^bad threw after .* ms: RangeError: boom/);
});

test("async rejection: logged and rejected with the original error", async () => {
  const { lines, logger } = makeLogger();
  const original = new Error("nope");
  const bad = withDebug(async function badAsync() { throw original; }, { logger });
  await assert.rejects(bad(), (e) => e === original);
  assert.match(lines.error[0], /^badAsync threw/);
});

test("preserves `this` for object methods", () => {
  const { logger } = makeLogger();
  const counter = {
    count: 0,
    increment: withDebug(function increment(step) { this.count += step; return this.count; }, { logger }),
  };
  assert.equal(counter.increment(5), 5);
  assert.equal(counter.count, 5);
});

test("anonymous functions fall back to 'anonymous' or options.name", () => {
  const { lines, logger } = makeLogger();
  withDebug([].map.call([1], (x) => () => x)[0], { logger })();
  assert.match(lines.log[0], /^Calling anonymous with/);
  withDebug(() => 1, { logger, name: "custom" })();
  assert.match(lines.log.at(-2), /^Calling custom with/);
});

test("keeps name and length; handles circular arguments", () => {
  const { lines, logger } = makeLogger();
  const f = withDebug(function three(a, b, c) { return "ok"; }, { logger });
  assert.equal(f.name, "three");
  assert.equal(f.length, 3);
  const loop = { a: 1 }; loop.self = loop;
  f(loop, 10n, () => {});
  assert.match(lines.log[0], /\[Circular\]/);
  assert.match(lines.log[0], /"10n"/);
});

test("rejects non-functions", () => {
  assert.throws(() => withDebug(42), TypeError);
});
