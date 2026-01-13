import { getUserByName, getUserByEmail, createUser } from "../models/users.js";
import { matchedData } from "express-validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function postSignup(req, res) {
  const { name, email, password } = matchedData(req);

  const userExists =
    (await getUserByName(name)) || (await getUserByEmail(email));

  if (userExists) {
    return res.status(409).json({ error: "user already exists" });
  }

  await createUser(name, email, password);

  res.json({ message: "user created successfully" });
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
    }
  );
}
