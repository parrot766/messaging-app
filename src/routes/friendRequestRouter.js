import { Router } from "express";
import { postFriendRequest } from "../controllers/friendRequestController.js";
import authenticate from "../middlewares/auth.js";

const friendRequestRouter = Router();

friendRequestRouter.post("/", authenticate, postFriendRequest);

export default friendRequestRouter;
