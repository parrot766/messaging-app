import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { validateMessage } from "../middlewares/messageValidation.js";
import { postMessage } from "../controllers/messageController.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const messageRouter = Router();

messageRouter.post(
  "/",
  authenticate,
  validateMessage,
  handleValidationErrors,
  postMessage
);

export default messageRouter;
