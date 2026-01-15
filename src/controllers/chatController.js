import { matchedData } from "express-validator";
import {
  createPrivateChat,
  removeChatForUser,
} from "../services/chatService.js";

export async function postCreateChat(req, res) {
  try {
    const { memberName } = req.body;
    const userId = req.user.id;

    const chat = await createPrivateChat(userId, memberName);

    return res.status(201).json({ chat });
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "User does not exist." });
    }

    console.error(error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function deleteChatForUser(req, res) {
  try {
    const { chatUuid } = matchedData(req);
    const userId = req.user.id;

    await removeChatForUser(chatUuid, userId);

    return res.sendStatus(204);
  } catch (error) {
    if (error.message === "CHAT_NOT_FOUND") {
      return res.status(404).json({ error: "Chat does not exist." });
    }

    if (error.message === "NOT_CHAT_MEMBER") {
      return res.status(403).json({ error: "Forbidden" });
    }
  }
}
