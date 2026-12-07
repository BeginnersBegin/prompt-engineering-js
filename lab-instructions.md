---
markdown-version: v1
tool-type: ai-classroom
---
---
markdown-version: v1
tool-type: theia
---

::page{title="Lab: [Option A - JavaScript]:Prompt Engineering for Software Development"}

<p><img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBM-CC0100EN-SkillsNetwork/images/IDSN-logo.png" width="200/"> </p>

**Estimated Time**: 60 minutes

In this lab, you\'ll learn how to apply prompt engineering techniques to generate high-quality code using Large Language Models (LLMs) such as GPT-5.6 Luna. You\'ll practice crafting effective prompts, iterating on results, and applying best practices for software development tasks.

### Learning objectives

After completing this lab, you should be able to perform the following tasks:

- Apply core prompt engineering techniques to software development
- Write clear, specific prompts that generate production-ready code
- Use few-shot learning with examples to improve code quality
- Iterate on prompts to refine outputs
- Request appropriate documentation and testing alongside code
- Convert vague requirements into specific, actionable prompts

---

::page{title="Prerequisites"}

**Important!** This lab requires access to an LLM interface. Use one of the currently availabile **non-depreciated** LLMs. The default LLM displayed in the drop-down field might not be the model you want to use.

1. When you start the lab, you will see the following landing page interface.

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/1SEvJ6HbdZ8zx-m9UUvJOg/1-landing.png"   >

2. Select the appropriate LLM from the available drop-down options.
For best results, at the time of releasing this lab, we recommend using GPT-5.6 Luna or another low-cost provider, as these models provide a good balance of performance and cost-effectiveness for learning. Avoid depricated models. 

3. Start typing the prompts in the message interface and select **Start Chat**.

::page{title="Task 1: Understanding prompt specificity"}

In this task, you\'ll learn how adding specificity to your prompts dramatically improves code quality.

### Step 1A: Try a vague prompt

Navigate to your LLM interface and enter the following prompt:

```
Write a function to sum numbers
```

**Expected observation**: You\'ll likely receive a simple, generic function with minimal documentation and no error handling.

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/rQ-gAvrNurQUiifao7Z5gQ/2-sum%20numbers.png"   >

*Description*: An example screenshot showing a basic sum function with minimal features.

### Step 1B: Analyze the vague result

Review the generated code for the following results:
- Is there error handling?
- Is there documentation?
- What programming language was used?
- Are there usage examples?
- Is it production-ready?

**Typical issues**: The output is ambiguous, lacks context, and may not meet your actual requirements.

### Step 1C: Create a specific prompt

Now, try this improved version in your LLM interface:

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

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/H413fPPg_avO74HXV5gSBw/Screenshot%202025-10-31%20at%2020-02-40%20Skills%20Network%20Labs.png"   >

*Description*: Example Screenshot showing a well-documented function with error handling and examples.

### Step 1D: Compare the results

Compare both outputs side-by-side. Note the differences:

| Aspect | Vague prompt | Specific prompt |
|--------|--------------|-----------------|
| Documentation | N | Y |
| Error handling | N | Y |
| Examples | N | Y |
| Type safety | Maybe | Y |
| Production-ready | N | Y |

**Key takeaway**: Specificity transforms generic code into production-ready solutions.

::page{title="Step 2 - Using few-shot learning with examples"}

Few-shot learning involves providing examples to guide the model\'s output. In this task, you\'ll see how examples improve code generation.

### Step 2A: Generate code without examples (Zero-Shot)

Enter this prompt in your LLM interface:

```
Write a JavaScript function to validate email addresses
```

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/sFVEHGwouHaKU0g_sMf2LQ/Screenshot%202025-10-31%20at%2020-04-11%20Skills%20Network%20Labs.png"  >

*Description*: Screenshot of basic email validation function.

**Note**: The function may work but might miss edge cases you care about.

### Step 2B: Generate code with examples (Few-Shot)

Now try this improved prompt with specific examples:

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

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/5RdbgJuA1K__vg-3eX99jw/Screenshot%202025-10-31%20at%2020-06-42%20Skills%20Network%20Labs.png"   >

*Description*: Screenshot showing email validation with comprehensive test cases.

### Step 2C: Observe the improvements

Compare the two outputs and note:
- Does the few-shot version handle edge cases better?
- Are the test cases included?
- Is the regex or validation logic more comprehensive?

**Key takeaway**: Examples help the model understand your exact requirements and edge cases.

---

::page{title="Step 3 : Specifying code style and best practices"}

Professional code follows style guidelines and best practices. In this task, you\'ll learn to request these explicitly.

### Step 3A: Request a REST API endpoint with standards

Enter this detailed prompt:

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

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/1SWHn3jCCeg99dwIGCkkkw/Screenshot%202025-10-31%20at%2020-08-37%20Skills%20Network%20Labs.png"   >

*Description*: Screenshot of a well-structured Express.js endpoint with validation.

### Step 3B: Verify style requirements

Check that the generated code includes:
- Proper Express.js patterns (router, middleware, handlers)
- Proper HTTP status codes (201, 400)
- JavaScript naming conventions (camelCase)
- Input validation (using express-validator, joi, or manual validation)
- Comprehensive validation for all fields
- Descriptive error messages in JSON format
- Async/await syntax
- Try-catch error handling

**Tip**: You can ask the model to explain any part of the code by following up with: 

```
Explain the validation logic in the above code
```

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/b4vBxvA5cA3SEEDh06R8IA/Screenshot%202025-10-31%20at%2020-09-38%20Skills%20Network%20Labs.png"   >

::page{title="Challenge section"}

Now it\'s time to test your prompt engineering skills! Complete this challenge by crafting effective prompts. Try to solve each challenge before revealing the hints.

---

## Challenge: The debug helper utility

### Objective
Create a prompt that generates a JavaScript function wrapper utility capable of wrapping any function to provide execution insights.

### Requirements
Your generated solution should:
- Take any function and wrap it to log execution details
- Time the function execution using performance.now() or Date.now()
- Log the function name and input arguments before execution
- Log the return value after execution
- Catch and log any exceptions that occur
- Return the result (or rethrow the error with proper logging)
- Use console methods (console.log, console.error, console.time) or a logging library
- Support both synchronous and asynchronous functions
- Use modern JavaScript features (arrow functions, spread operator, async/await)

### Your task
Write a prompt in your LLM interface that generates this debugging utility. Test the generated code to ensure it meets all requirements.

### Hint 1
<details>
<summary>Click to reveal Hint 1</summary>

Think about the structure: Do you want a higher-order function, a decorator pattern, or a wrapper utility? Be specific in your prompt about which approach to use. Consider requesting example usage that shows how to wrap both regular functions and async functions.
</details>

### Hint 2
<details>
<summary>Click to reveal Hint 2</summary>

Your prompt needs to specify:
- Use performance.now() or console.time/console.timeEnd for execution timing
- Use console.log for normal output and console.error for exceptions
- The exact format of log messages (e.g., "Calling functionName with args: ...")
- Request both the utility implementation and example usage
- Specify support for both sync and async functions
- Mention using try-catch for error handling
</details>

### Hint 3
<details>
<summary>Click to reveal Hint 3</summary>

Example prompt structure:
```
Write a JavaScript debugging utility function that:
- Takes a function as input and returns a wrapped version
- Logs the function name and arguments before execution
- Times the execution using performance.now()
- Logs the execution time and return value after completion
- Handles both synchronous and asynchronous functions
- Catches exceptions, logs them using console.error, and rethrows
- Uses console.log for normal output and console.error for errors
- Include example usage with both regular functions and async functions
- Use modern JavaScript (ES6+) features like arrow functions and async/await
- Follow JavaScript naming conventions and include JSDoc comments
```
</details>

## Best practices summary

| Best practice | Why it matters |
|--------------|----------------|
| Be specific | Vague prompts yield vague results |
| Use examples | Shows the model exactly what you want |
| Iterate | Complex code is built step-by-step |
| Request documentation | Makes code maintainable |
| Specify constraints | Ensures code fits your environment |
| Ask for tests | Improves code quality and reliability |

## Summary
**Congratulations! You successfully completed the Prompt Engineering for Software Development lab.**

In this lab, you have:

- Applied specificity to transform vague prompts into production-ready code
- Used few-shot learning with examples to handle edge cases
- Specified code style requirements and best practices
- Generated well-documented, educational code implementations
- Built complex solutions through iterative prompt refinement
- Applied technical constraints and requirements to prompts
- Completed hands-on challenges to test your prompt engineering skills
---
## Author(s)
- [Ramanujam Srinivasan](https://www.linkedin.com/in/ramanujamrs/)

<!--
## Changelog
 
| Date       | Version | Changed by       | Change Description                 |
|------------|---------|------------------|------------------------------------|
| 03-02-2026 | 0.1 | P. Kravitz | Changelog added Line 37 includes disclaimer/clarification about model selection. Minor grammar edits. Spelling corrections for GPT model applied.|
-->

