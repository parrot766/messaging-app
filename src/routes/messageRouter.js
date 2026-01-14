import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import {
  validateMessage,
  validateMessageDeletion,
} from "../middlewares/messageValidation.js";
import {
  deleteMessage,
  postMessage,
} from "../controllers/messageController.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const messageRouter = Router();

messageRouter.post(
  "/",
  authenticate,
  validateMessage,
  handleValidationErrors,
  postMessage
);
messageRouter.delete(
  "/:messageId",
  authenticate,
  validateMessageDeletion,
  handleValidationErrors,
  deleteMessage
);

export default messageRouter;
