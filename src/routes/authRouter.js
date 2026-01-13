import { Router } from "express";
import { postLogin, postSignup } from "../controllers/authController.js";
import {
  validateLogin,
  validateUserSignup,
} from "../middlewares/authValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const authRouter = Router();

authRouter.post(
  "/signup",
  validateUserSignup,
  handleValidationErrors,
  postSignup
);
authRouter.post("/login", validateLogin, handleValidationErrors, postLogin);

export default authRouter;
