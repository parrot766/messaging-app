import {
  getUserByName,
  getUserByEmail,
  createUser,
  getUserById,
} from "../models/users.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import ConflictError from "../errors/ConflictError.js";
import UnauthorizedError from "../errors/UnauthorizedError.js";
import NotFoundError from "../errors/NotFoundError.js";

export async function signupUser(name, email, password) {
  const userExists =
    (await getUserByName(name)) || (await getUserByEmail(email));

  if (userExists) {
    throw new ConflictError("User already exists");
  }

  await createUser(name, email, password);
}

export async function loginUser(name, password) {
  const user = await getUserByName(name);
  if (!user) {
    throw new UnauthorizedError("Invalid credentials");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new UnauthorizedError("Invalid credentials");
  }

  const payload = {
    id: user.id,
    name: user.profile.username,
  };

  const token = jwt.sign({ user: payload }, process.env.JWT_SECRET, {
    expiresIn: "48h",
    algorithm: "HS256",
  });

  return { token, user: payload };
}

export async function getMe(userId) {
  const user = await getUserById(userId);
  if (!user) {
    throw new NotFoundError("User not found");
  }

  const publicUser = {
    id: user.id,
    name: user.profile.username,
  };

  return publicUser;
}
