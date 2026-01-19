import { getUserByName } from "../models/users.js";
import { matchedData } from "express-validator";
import { signupUser } from "../services/authService.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function postSignup(req, res) {
  const { name, email, password } = matchedData(req);

  try {
    signupUser(name, email, password);

    return res.json({ message: "user created successfully" });
  } catch (error) {
    if (error.message === "USER_ALREADY_EXISTS") {
      return res
        .status(409)
        .json([{ path: "_form", msg: "User already exists" }]);
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function postLogin(req, res) {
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
    },
  );
}
