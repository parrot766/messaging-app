import { matchedData } from "express-validator";
import { getMe, loginUser, signupUser } from "../services/authService.js";

export async function postSignup(req, res) {
  const { name, email, password } = matchedData(req);

  try {
    await signupUser(name, email, password);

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

  try {
    const user = await loginUser(name, password);

    return res.json(user);
  } catch (error) {
    if (error.message === "INVALID_CREDENTIALS") {
      return res
        .status(401)
        .json([{ path: "_form", msg: "invalid credentials" }]);
    }
    if (error.message === "TOKEN_GENERATION_FAILED") {
      return res
        .status(500)
        .json([{ path: "_form", msg: "failed to generate token" }]);
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getLoggedUser(req, res) {
  const userId = req.user.id;

  try {
    const user = await getMe(userId);

    return res.status(200).json({ user });
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}
