# Prompt Engineering for Software Development (JavaScript)

Prompts, reference code and tests for the IBM Skills Network lab
*"Prompt Engineering for Software Development, Option A: JavaScript"*.

The lab teaches four techniques: **be specific**, **use few-shot examples**, **state style
and standards**, and **iterate**. For each task this repo keeps the prompt, a reference
version of the code that prompt should produce, and **tests that run**. The tests matter
because a well-written prompt makes better code more likely, but only running the code
shows whether it actually works.

| Lab task | Prompt | Reference code | Tests |
|---|---|---|---|
| 1. Specificity | [prompts/task1-specificity.md](prompts/task1-specificity.md) | [src/calculateSum.js](src/calculateSum.js) | 4 |
| 2. Few-shot examples | [prompts/task2-few-shot.md](prompts/task2-few-shot.md) | [src/validateEmail.js](src/validateEmail.js) | 20 |
| 3. Style and standards | [prompts/task3-style-standards.md](prompts/task3-style-standards.md) | [src/usersRouter.js](src/usersRouter.js) | 6 |
| Challenge: debug helper | [prompts/challenge-prompt.md](prompts/challenge-prompt.md) | [src/withDebug.js](src/withDebug.js) | 9 |

## Run it

Requires **Node.js 18+**.

```bash
npm install
npm test          # runs all 39 tests
npm run demo      # shows the debug wrapper's log output
npm start         # starts the Task 3 API on http://localhost:3000
```

Try the API:
```bash
curl -X POST -H "Content-Type: application/json" \
     -d '{"username":"ada","email":"ada@example.com","age":36}' \
     http://localhost:3000/api/users                     # 201

curl -X POST -H "Content-Type: application/json" \
     -d '{"username":"ada","email":"bad","age":"36"}' \
     http://localhost:3000/api/users                     # 400 with field errors
```

## Challenge: debug helper

`withDebug(fn, options)` wraps any function and logs its name and arguments, the time
taken, and the return value or error:

```
Calling add with args: [2,3]
add returned 5 in 0.03 ms
Calling fetchUser with args: [7]
fetchUser resolved {"id":7,"name":"Ada"} in 50.60 ms
Calling divide with args: [1,0]
divide threw after 0.08 ms: RangeError: Cannot divide by zero
```

It also handles the traps the lab's hints don't mention:

| Trap | What a naive wrapper does | `withDebug` |
|---|---|---|
| Async functions | Logs ~0 ms, because the Promise returns immediately | Times until the Promise settles |
| Function returning a Promise (not `async`) | Missed by `fn.constructor.name === "AsyncFunction"` checks | Detects any returned thenable |
| Object methods | Breaks `this` when using an arrow wrapper | `fn.apply(this, args)` |
| Anonymous functions | Logs an empty name | Falls back to `options.name`, then `"anonymous"` |
| Circular or BigInt arguments | `JSON.stringify` throws inside the logger | Safe serialiser |
| Errors | Rethrows a new or modified error | Rethrows the **original** error |

The improved prompt that asks for all of this is in
[prompts/challenge-prompt.md](prompts/challenge-prompt.md).

## Notes on the lab

- **"Production-ready"** in the lab's comparison table really means "closer to
  production-ready". Code from any prompt still needs to be run and tested; this repo does that.
- **"Type safety: Y"** isn't possible in plain JavaScript. A specific prompt gets you
  runtime type *checks*. For real type safety, ask for TypeScript.
- Pick any current, non-deprecated model in the lab's model list. Results vary between
  models and between runs.

## Credits

Lab by Ramanujam Srinivasan, IBM Skills Network. Prompts are from the lab; reference
code and tests are written for this repo.
