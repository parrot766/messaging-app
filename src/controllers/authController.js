import { getUserByName, getUserByEmail, createUser } from "../models/users.js";
import { body, validationResult, matchedData } from "express-validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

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

const validateLogin = [
  body("name").trim().notEmpty().withMessage("Username is required."),
  body("password").notEmpty().withMessage("Password is required."),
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

export const postLogin = [
  validateLogin,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, password } = matchedData(req);

    const user = await getUserByName(name);
    if (!user) {
      return res.status(401).json({ error: "invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: "invalid credentials" });
    }

    const payload = {
      id: user.id,
      name: user.name,
    };

    jwt.sign(
      { user: payload },
      process.env.JWT_SECRET,
      { expiresIn: "48h", algorithm: "HS256" },
      (err, token) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ error: "failed to generate token" });
        }

        res.json({ token });
      }
    );
  },
];
