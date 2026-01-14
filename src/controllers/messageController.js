import { matchedData } from "express-validator";
import { sendMessage } from "../services/messageService.js";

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
