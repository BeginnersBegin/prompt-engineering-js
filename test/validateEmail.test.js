const test = require("node:test");
const assert = require("node:assert/strict");
const { validateEmail } = require("../src/validateEmail");

// The few-shot examples from the lab prompt
const valid = ["user@example.com", "john.doe@company.co.uk", "test+filter@domain.org"];
const invalid = ["@example.com", "user@.com", "username", "user @example.com"];

for (const email of valid) {
  test(`valid (lab example): ${email}`, () => assert.equal(validateEmail(email), true));
}
for (const email of invalid) {
  test(`invalid (lab example): ${JSON.stringify(email)}`, () => assert.equal(validateEmail(email), false));
}

// Extra edge cases the zero-shot version usually misses
const extraInvalid = [
  "user@@example.com", "user@example", "user@example.c", ".user@example.com",
  "user.@example.com", "us..er@example.com", "user@-example.com", "user@example..com",
  "", null, undefined, 123,
];
for (const email of extraInvalid) {
  test(`invalid (edge case): ${JSON.stringify(email)}`, () => assert.equal(validateEmail(email), false));
}
test("valid (edge case): sub-domains and digits", () => {
  assert.equal(validateEmail("a1@mail.sub.example.io"), true);
});
