import { Router } from "express";
import { postSignup } from "../controllers/authController.js";

const authRouter = Router();

authRouter.post("/signup", postSignup);

export default authRouter;
