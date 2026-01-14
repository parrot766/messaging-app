import { getChatByUuid } from "../models/chats.js";
import {
  createMessage,
  deleteMessage,
  getMessageById,
} from "../models/messages.js";

export async function sendMessage(content, senderId, chatUuid) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new Error("CHAT_NOT_FOUND");
  }

  const message = await createMessage(content, senderId, chat.id);

  return message;
}

export async function removeMessage(messageId, userId) {
  const message = await getMessageById(Number(messageId));
  if (!message) {
    throw new Error("MESSAGE_NOT_FOUND");
  }

  if (message.senderId !== userId) {
    throw new Error("NOT_MESSAGE_OWNER");
  }

  return await deleteMessage(message.id);
}
