import express, { json, urlencoded } from "express";
import cors from "cors";
import authRouter from "./routes/authRouter.js";
import chatRouter from "./routes/chatRouter.js";
import messageRouter from "./routes/messageRouter.js";
import userRouter from "./routes/userRouter.js";
import friendRequestRouter from "./routes/friendRequestRouter.js";
import friendRouter from "./routes/friendRouter.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use("/api/chat", chatRouter);
app.use("/api/message", messageRouter);
app.use("/api/user", userRouter);
app.use("/api/friend-requests", friendRequestRouter);
app.use("/api/friends", friendRouter);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Listening on port ${PORT}!`));
