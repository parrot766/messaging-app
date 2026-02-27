import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import {
  deleteFriend,
  getFriendsList,
} from "../controllers/friendController.js";

const friendRouter = Router();

friendRouter.get("/", authenticate, getFriendsList);
friendRouter.delete("/:username", authenticate, deleteFriend);

export default friendRouter;
