import {
  getUserByName,
  getUserByEmail,
  createUser,
  getUserById,
} from "../models/users.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function signupUser(name, email, password) {
  const userExists =
    (await getUserByName(name)) || (await getUserByEmail(email));

  if (userExists) {
    throw new Error("USER_ALREADY_EXISTS");
  }

  await createUser(name, email, password);
}

export async function loginUser(name, password) {
  const user = await getUserByName(name);
  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const payload = {
    id: user.id,
    name: user.profile.username,
  };

  try {
    const token = jwt.sign({ user: payload }, process.env.JWT_SECRET, {
      expiresIn: "48h",
      algorithm: "HS256",
    });

    return { token, user: payload };
  } catch (error) {
    throw new Error("TOKEN_GENERATION_FAILED");
  }
}

export async function getMe(userId) {
  const user = await getUserById(userId);
  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const publicUser = {
    id: user.id,
    name: user.profile.username,
  };

  return publicUser;
}
