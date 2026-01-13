import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { postMessage } from "../controllers/messageController.js";

const messageRouter = Router();

messageRouter.post("/", authenticate, postMessage);

export default messageRouter;
