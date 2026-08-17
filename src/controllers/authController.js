import { matchedData } from "express-validator";
import { getMe, loginUser, signupUser } from "../services/authService.js";

export async function postSignup(req, res, next) {
  const { name, email, password } = matchedData(req);

  try {
    await signupUser(name, email, password);

    return res.json({ message: "user created successfully" });
  } catch (error) {
    next(error);
  }
}

export async function postLogin(req, res, next) {
  const { name, password } = matchedData(req);

  try {
    const user = await loginUser(name, password);

    return res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function getLoggedUser(req, res, next) {
  const userId = req.user.id;

  try {
    const user = await getMe(userId);

    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}
