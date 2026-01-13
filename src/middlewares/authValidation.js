import { body } from "express-validator";

export const validateUserSignup = [
  body("name")
    .trim()
    .isLength({ min: 3, max: 16 })
    .withMessage("Username must be between 3 and 16 characters."),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Email must be valid."),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long."),
];

export const validateLogin = [
  body("name").trim().notEmpty().withMessage("Username is required."),
  body("password").notEmpty().withMessage("Password is required."),
];
