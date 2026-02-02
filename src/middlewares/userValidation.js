import { body } from "express-validator";

export const validateProfileUpdate = [
  body("bio")
    .trim()
    .notEmpty()
    .withMessage("Bio can't be empty.")
    .isLength({ min: 1, max: 140 })
    .withMessage("Bio must be between 1 and 140 characters.")
    .optional(),
  body("avatar").trim().isURL().optional(),
];
