const test = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("../src/app");

let server, baseUrl;
test.before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

const post = (body, raw = false) =>
  fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: raw ? body : JSON.stringify(body),
  }).then(async (r) => ({ status: r.status, json: await r.json() }));

test("201 for a valid user", async () => {
  const { status, json } = await post({ username: "ada", email: "ada@example.com", age: 36 });
  assert.equal(status, 201);
  assert.equal(json.username, "ada");
  assert.ok(json.id);
});

test("400 lists every missing field", async () => {
  const { status, json } = await post({});
  assert.equal(status, 400);
  assert.deepEqual(json.errors.map((e) => e.field).sort(), ["age", "email", "username"]);
});

test("400 for wrong types (age as a string)", async () => {
  const { status, json } = await post({ username: "ada", email: "ada@example.com", age: "36" });
  assert.equal(status, 400);
  assert.match(json.errors[0].message, /integer/);
});

test("400 for age outside 18-120", async () => {
  for (const age of [17, 121]) {
    const { status, json } = await post({ username: "ada", email: "ada@example.com", age });
    assert.equal(status, 400);
    assert.match(json.errors[0].message, /between 18 and 120/);
  }
});

test("400 for a bad email", async () => {
  const { status, json } = await post({ username: "ada", email: "not-an-email", age: 30 });
  assert.equal(status, 400);
  assert.equal(json.errors[0].field, "email");
});

test("400 JSON (not HTML) for malformed JSON", async () => {
  const { status, json } = await post("{bad json", true);
  assert.equal(status, 400);
  assert.match(json.message, /valid JSON/);
});
