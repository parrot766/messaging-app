import { Router } from "express";
import {
  deleteFriendRequest,
  getFriendRequests,
  postAcceptFriendRequest,
  postFriendRequest,
} from "../controllers/friendRequestController.js";
import authenticate from "../middlewares/auth.js";

const friendRequestRouter = Router();

friendRequestRouter.post("/", authenticate, postFriendRequest);
friendRequestRouter.get("/", authenticate, getFriendRequests);
friendRequestRouter.post("/:id/accept", authenticate, postAcceptFriendRequest);
friendRequestRouter.delete("/:id", authenticate, deleteFriendRequest);

export default friendRequestRouter;
