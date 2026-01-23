import { Router } from "express";
import {
  deleteChatForUser,
  getUserChats,
  postCreateChat,
} from "../controllers/chatController.js";
import authenticate from "../middlewares/auth.js";
import { validateChatDeletion } from "../middlewares/chatValidation.js";
import { handleValidationErrors } from "../middlewares/handleValidationErrors.js";

const chatRouter = Router();

chatRouter.get("/", authenticate, getUserChats);
chatRouter.post("/", authenticate, postCreateChat);
chatRouter.delete(
  "/:chatUuid",
  authenticate,
  validateChatDeletion,
  handleValidationErrors,
  deleteChatForUser,
);

export default chatRouter;
