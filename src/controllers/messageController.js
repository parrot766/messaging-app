import { matchedData } from "express-validator";
import { removeMessage, sendMessage } from "../services/messageService.js";

export async function postMessage(req, res) {
  try {
    const { content, chatUuid } = matchedData(req);
    const senderId = req.user.id;

    const message = await sendMessage(content, senderId, chatUuid);

    return res.status(201).json({ message });
  } catch (error) {
    if (error.message === "CHAT_NOT_FOUND") {
      return res.status(404).json({ error: "Chat does not exist." });
    }
    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function deleteMessage(req, res) {
  try {
    const { messageId } = matchedData(req);
    const userId = req.user.id;

    await removeMessage(messageId, userId);

    return res.sendStatus(204);
  } catch (error) {
    if (error.message === "MESSAGE_NOT_FOUND") {
      return res.status(404).json({ error: "Message does not exist." });
    }

    if (error.message === "NOT_MESSAGE_OWNER") {
      return res.status(403).json({ error: "Forbidden." });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}
