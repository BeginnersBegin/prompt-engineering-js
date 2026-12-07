# Task 2: Few-shot learning with examples

## Zero-shot
```
Write a JavaScript function to validate email addresses
```
Usually returns a one-line regex that misses edge cases such as `user@.com` or `us..er@x.com`.

## Few-shot
```
Write a JavaScript function to validate email addresses. Here are examples of the behavior I want:

Valid emails:
- user@example.com → true
- john.doe@company.co.uk → true
- test+filter@domain.org → true

Invalid emails:
- @example.com → false
- user@.com → false
- username → false
- user @example.com → false

Include these test cases in the JSDoc comments and provide example usage.
```
Reference result: [`src/validateEmail.js`](../src/validateEmail.js). The lab's 7 examples
plus 13 extra edge cases are checked in [`test/validateEmail.test.js`](../test/validateEmail.test.js).

**Takeaway:** the examples pin down the exact edge cases you care about. Turning them into
real tests makes the requirement checkable.

**Caveat:** any regex or rule-based email check is approximate. The only real proof that
an address works is sending a confirmation email to it.
