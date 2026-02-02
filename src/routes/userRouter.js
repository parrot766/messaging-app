import { Router } from "express";
import {
  getUserProfile,
  patchUserProfile,
} from "../controllers/userController.js";
import authenticate from "../middlewares/auth.js";
import { validateProfileUpdate } from "../middlewares/userValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const userRouter = Router();

userRouter.get("/me", authenticate, getUserProfile);
userRouter.patch(
  "/me",
  authenticate,
  validateProfileUpdate,
  handleValidationErrors,
  patchUserProfile,
);

export default userRouter;
