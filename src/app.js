import express, { json, urlencoded } from "express";
import cors from "cors";
import authRouter from "./routes/authRouter.js";
import chatRouter from "./routes/chatRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use("/api/message", chatRouter);

app.listen(PORT, () => console.log(`Listening on port ${PORT}!`));
