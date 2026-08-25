import ForbiddenError from "../errors/ForbiddenError.js";
import NotFoundError from "../errors/NotFoundError.js";
import { getChatMembership } from "../models/chatMembers.js";
import { getChatByUuid } from "../models/chats.js";
import { getFriendship } from "../models/friends.js";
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

  const friend = chat.members.find((member) => member.userId !== senderId);
  if (!friend) {
    throw new NotFoundError("Recipient no longer exists");
  }

  const friendship = await getFriendship(
    senderId,
    friend.user.profile.username,
  );
  if (!friendship) {
    throw new ForbiddenError();
  }

  const message = await createMessage(content, senderId, chat.id);

  return message;
}

export async function removeMessage(messageId, userId) {
  const message = await getMessageById(Number(messageId));
  if (!message) {
    throw new NotFoundError("Message not found");
  }

  if (message.senderId !== userId) {
    throw new ForbiddenError();
  }

  return await deleteMessage(message.id);
}
