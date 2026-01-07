import { getUserByName, getUserByEmail, createUser } from "../models/users.js";
import { body, validationResult, matchedData } from "express-validator";

const validateUserSignup = [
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

export const postSignup = [
  validateUserSignup,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors });
    }

    const { name, email, password } = matchedData(req);

    const userExists =
      (await getUserByName(name)) || (await getUserByEmail(email));

    if (userExists) {
      return res.status(409).json({ error: "user already exists" });
    }

    await createUser(name, email, password);

    res.json({ message: "user created successfully" });
  },
];
