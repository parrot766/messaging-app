import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { getFriendsList } from "../controllers/friendController.js";

const friendRouter = Router();

friendRouter.get("/", authenticate, getFriendsList);

export default friendRouter;
