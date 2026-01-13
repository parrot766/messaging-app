import { getChatByUuid } from "../models/chats.js";
import { createMessage } from "../models/messages.js";

export async function sendMessage(content, senderId, chatUuid) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new Error("CHAT_NOT_FOUND");
  }

  const message = await createMessage(content, senderId, chat.id);

  return message;
}
