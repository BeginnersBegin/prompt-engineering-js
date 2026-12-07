/**
 * Task 3: Express.js REST endpoint POST /api/users, written to the standards
 * listed in the prompt (express-validator, async/await, try-catch,
 * 201 / 400 status codes, JSON error messages, camelCase, JSDoc).
 */
const express = require("express");
const { body, validationResult } = require("express-validator");

const usersRouter = express.Router();

/** In-memory store for the demo (replace with a database in a real app). */
const users = [];

/** Validation rules for creating a user. */
const createUserRules = [
  body("username")
    .exists({ values: "null" }).withMessage("username is required")
    .bail()
    .isString().withMessage("username must be a string")
    .bail()
    .trim()
    .isLength({ min: 3, max: 30 }).withMessage("username must be 3-30 characters"),
  body("email")
    .exists({ values: "null" }).withMessage("email is required")
    .bail()
    .isString().withMessage("email must be a string")
    .bail()
    .trim()
    .isEmail().withMessage("email must be a valid email address"),
  body("age")
    .exists({ values: "null" }).withMessage("age is required")
    .bail()
    // Reject numeric strings such as "30": the prompt asks for the correct TYPE
    .custom((value) => typeof value === "number" && Number.isInteger(value))
    .withMessage("age must be an integer")
    .bail()
    .isInt({ min: 18, max: 120 }).withMessage("age must be between 18 and 120"),
];

/**
 * Creates a user.
 *
 * @route POST /api/users
 * @param {import("express").Request} req - JSON body: { username, email, age }
 * @param {import("express").Response} res
 * @returns {Promise<void>} 201 with the created user, 400 with validation errors,
 *   or 500 on unexpected failure.
 */
const createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array().map(({ path, msg }) => ({ field: path, message: msg })),
      });
    }

    const { username, email, age } = req.body;
    const newUser = { id: users.length + 1, username, email, age };
    users.push(newUser); // would be `await db.insert(...)` in a real app

    return res.status(201).json(newUser);
  } catch (error) {
    console.error("Failed to create user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

usersRouter.post("/api/users", createUserRules, createUser);

module.exports = { usersRouter, users };
