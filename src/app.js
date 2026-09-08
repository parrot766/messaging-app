import express, { json, urlencoded } from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import cors from "cors";
import authRouter from "./routes/authRouter.js";
import chatRouter from "./routes/chatRouter.js";
import messageRouter from "./routes/messageRouter.js";
import userRouter from "./routes/userRouter.js";
import friendRequestRouter from "./routes/friendRequestRouter.js";
import friendRouter from "./routes/friendRouter.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { registerChatSocket } from "./sockets/chatSocket.js";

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

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.use((socket, next) => {
  const token = socket.handshake.auth.token;

  if (!token) {
    return next(new Error("Unauthorized"));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, data) => {
    if (err) {
      return next(new Error("Unauthorized"));
    }

    socket.user = {
      id: data.user.id,
    };

    next();
  });
});

registerChatSocket(io);

httpServer.listen(PORT, () => console.log(`Listening on port ${PORT}!`));
