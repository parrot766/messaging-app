import { Router } from "express";
import { postCreateChat } from "../controllers/chatController.js";
import authenticate from "../middlewares/auth.js";

const chatRouter = Router();

chatRouter.post("/create", authenticate, postCreateChat);

export default chatRouter;
