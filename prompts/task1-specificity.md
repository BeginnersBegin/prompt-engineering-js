# Task 1: Prompt specificity

## Vague prompt
```
Write a function to sum numbers
```
Typical result: no language chosen for you, no error handling, no docs, no examples.

## Specific prompt
```
Write a JavaScript function called calculateSum that:
- Takes an array of numbers as input
- Returns the sum of all numbers
- Includes error handling for null, undefined, or empty arrays
- Includes error handling for non-numeric values in the array
- Has JSDoc comments explaining its purpose, parameters, and return value
- Includes 2 example usage cases in comments
- Uses modern JavaScript (ES6+) features where appropriate
- Follows JavaScript best practices
```
Reference result: [`src/calculateSum.js`](../src/calculateSum.js), tested in
[`test/calculateSum.test.js`](../test/calculateSum.test.js).

## Comparison

| Aspect | Vague prompt | Specific prompt |
|---|---|---|
| Documentation | No | Yes (JSDoc + examples) |
| Error handling | No | Yes (null/undefined, empty, non-numeric, NaN/Infinity) |
| Examples | No | Yes |
| Type checks | Maybe | Runtime checks only. Plain JavaScript has no static type safety (use TypeScript or JSDoc + `// @ts-check` for that) |
| Production-ready | No | Closer, **after** you run and test it |

**Tip:** `typeof NaN === "number"`, so a naive `typeof` check lets `NaN` through.
Asking for "finite numbers" in the prompt avoids that.
