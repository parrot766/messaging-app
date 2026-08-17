import { matchedData } from "express-validator";
import { removeMessage, sendMessage } from "../services/messageService.js";

export async function postMessage(req, res, next) {
  try {
    const { content, chatUuid } = matchedData(req);
    const senderId = req.user.id;

    const message = await sendMessage(content, senderId, chatUuid);

    return res.status(201).json({ message });
  } catch (error) {
    next(error);
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const { messageId } = matchedData(req);
    const userId = req.user.id;

    await removeMessage(messageId, userId);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}
