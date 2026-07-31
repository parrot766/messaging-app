import { Router } from "express";
import {
  getProfileInformation,
  getUserProfile,
  patchUserProfile,
  postUserAvatar,
} from "../controllers/userController.js";
import authenticate from "../middlewares/auth.js";
import {
  validateProfileUpdate,
  validateUsername,
} from "../middlewares/userValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";
import { upload } from "../config/upload.js";

const userRouter = Router();

userRouter.get("/me", authenticate, getUserProfile);
userRouter.get(
  "/:username",
  authenticate,
  validateUsername,
  handleValidationErrors,
  getProfileInformation,
);
userRouter.patch(
  "/me",
  authenticate,
  validateProfileUpdate,
  handleValidationErrors,
  patchUserProfile,
);
userRouter.post(
  "/me/avatar",
  authenticate,
  upload.single("avatar"),
  postUserAvatar,
);

export default userRouter;
