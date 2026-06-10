import { Router } from "express";
import {
  getLoggedUser,
  postLogin,
  postSignup,
} from "../controllers/authController.js";
import {
  validateLogin,
  validateUserSignup,
} from "../middlewares/authValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";
import authenticate from "../middlewares/auth.js";

const authRouter = Router();

authRouter.post(
  "/signup",
  validateUserSignup,
  handleValidationErrors,
  postSignup,
);
authRouter.post("/login", validateLogin, handleValidationErrors, postLogin);
authRouter.get("/me", authenticate, getLoggedUser);

export default authRouter;
