import { Router } from "express";
import {
  deleteChatForUser,
  getChat,
  getUserChats,
  patchChat,
  postCreateChat,
} from "../controllers/chatController.js";
import authenticate from "../middlewares/auth.js";
import {
  validateChatDeletion,
  validateGetChat,
} from "../middlewares/chatValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const chatRouter = Router();

chatRouter.get("/", authenticate, getUserChats);
chatRouter.get(
  "/:chatUuid",
  authenticate,
  validateGetChat,
  handleValidationErrors,
  getChat,
);
chatRouter.post("/", authenticate, postCreateChat);
chatRouter.delete(
  "/:chatUuid",
  authenticate,
  validateChatDeletion,
  handleValidationErrors,
  deleteChatForUser,
);
chatRouter.patch(
  "/:chatUuid/read",
  authenticate,
  validateGetChat,
  handleValidationErrors,
  patchChat,
);

export default chatRouter;
