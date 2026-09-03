import { matchedData } from "express-validator";
import {
  createPrivateChat,
  getChatWithMessages,
  getMyChats,
  markChatAsRead,
  removeChatForUser,
} from "../services/chatService.js";

export async function getUserChats(req, res, next) {
  try {
    const userId = req.user.id;

    const chats = await getMyChats(userId);

    return res.status(200).json({ chats });
  } catch (error) {
    next(error);
  }
}

export async function getChat(req, res, next) {
  try {
    const userId = req.user.id;
    const { chatUuid } = matchedData(req);

    const chat = await getChatWithMessages(userId, chatUuid);

    return res.status(200).json({ chat });
  } catch (error) {
    next(error);
  }
}

export async function postCreateChat(req, res, next) {
  try {
    const { memberName } = req.body;
    const userId = req.user.id;

    const chat = await createPrivateChat(userId, memberName);

    return res.status(201).json({ chat });
  } catch (error) {
    next(error);
  }
}

export async function deleteChatForUser(req, res, next) {
  try {
    const { chatUuid } = matchedData(req);
    const userId = req.user.id;

    await removeChatForUser(chatUuid, userId);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}

export async function patchChat(req, res, next) {
  try {
    const { chatUuid } = matchedData(req);
    const userId = req.user.id;

    await markChatAsRead(chatUuid, userId);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}
