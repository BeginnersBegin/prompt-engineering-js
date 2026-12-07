# Challenge prompt (improved beyond Hint 3)

```
Write a JavaScript debugging utility called withDebug(fn, options) that:
- Takes any function and returns a wrapped version with the same arguments and return value
- Before each call, logs: "Calling <name> with args: <args as JSON>"
- Uses the function's name, falling back to options.name, then "anonymous"
- Times execution with performance.now()
- After a successful call, logs: "<name> returned <value> in <ms> ms"
- Supports sync functions, async functions AND normal functions that return a Promise:
  detect a returned thenable and time until it settles (not until it is returned)
- On an exception or rejected Promise, logs with console.error including the stack,
  then rethrows / rejects with the ORIGINAL error object
- Preserves `this` (use a regular function and fn.apply(this, args)) so wrapped
  object methods keep working
- Serialises arguments safely: handle circular objects, BigInt and functions,
  and truncate long output
- Accepts an optional logger (default console) so it can be tested
- Keeps the wrapped function's name and length
- Uses modern JavaScript (arrow functions, rest/spread, async/await where useful),
  camelCase names and JSDoc comments
- Includes example usage: a sync function, an async function, a function that throws,
  and a wrapped object method
- Includes unit tests using Node's built-in node:test and node:assert
```

Compared with Hint 3, this prompt adds the details the hints leave out: Promise-returning
functions that aren't `async`, timing until a Promise settles, keeping `this`, an
anonymous-name fallback, safe serialisation, an injectable logger for tests, and the tests
themselves.
