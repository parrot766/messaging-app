import { Router } from "express";
import {
  getFriendRequests,
  postFriendRequest,
} from "../controllers/friendRequestController.js";
import authenticate from "../middlewares/auth.js";

const friendRequestRouter = Router();

friendRequestRouter.post("/", authenticate, postFriendRequest);
friendRequestRouter.get("/", authenticate, getFriendRequests);

export default friendRequestRouter;
