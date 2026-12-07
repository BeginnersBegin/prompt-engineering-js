# Task 3: Code style and best practices

## Prompt
```
Write an Express.js REST API endpoint that:
- Handles POST requests to /api/users
- Accepts JSON with fields: username, email, age
- Validates that all fields are present and are the correct type
- Validates that age is between 18 and 120
- Validates that email is in proper format
- Returns appropriate HTTP status codes (201 for success, 400 for validation errors)
- Uses async/await syntax
- Includes comprehensive error handling with try-catch blocks
- Returns descriptive error messages in JSON format for validation failures
- Follows JavaScript naming conventions (camelCase)
- Includes JSDoc comments
- Uses a validation library like express-validator or joi
```
Follow-up: `Explain the validation logic in the above code`

Reference result: [`src/usersRouter.js`](../src/usersRouter.js) and [`src/app.js`](../src/app.js),
tested over real HTTP in [`test/usersRouter.test.js`](../test/usersRouter.test.js).

## Checklist (verified by the tests)

- [x] Express router + validation middleware + handler
- [x] 201 on success, 400 on validation errors
- [x] camelCase names, JSDoc
- [x] express-validator rules for all three fields
- [x] Descriptive JSON errors: `{ message, errors: [{ field, message }] }`
- [x] async/await + try-catch (500 on unexpected errors)

**A detail models often get wrong:** "correct type" means `"age": "36"` (a string) should
be rejected. express-validator's `isInt()` accepts numeric strings, so the reference
adds an explicit type check.
