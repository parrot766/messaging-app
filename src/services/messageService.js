import ForbiddenError from "../errors/ForbiddenError.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getChatMembership } from "../models/chatMembers.js";
import { getChatByUuid } from "../models/chats.js";
import {
  createMessage,
  deleteMessage,
  getMessageById,
} from "../models/messages.js";

export async function sendMessage(content, senderId, chatUuid) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new NotFoundError("Chat does not exist");
  }

  const isParticipant = await getChatMembership(chat.id, senderId);
  if (!isParticipant) {
    throw new ForbiddenError();
  }

  const message = await createMessage(content, senderId, chat.id);

  return message;
}

export async function removeMessage(messageId, userId) {
  const message = await getMessageById(Number(messageId));
  if (!message) {
    throw new NotFoundError("MESSAGE_NOT_FOUND");
  }

  if (message.senderId !== userId) {
    throw new ForbiddenError("NOT_MESSAGE_OWNER");
  }

  return await deleteMessage(message.id);
}
