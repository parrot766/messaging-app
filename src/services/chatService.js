import { getChatMembership, markChatAsDeleted } from "../models/chatMembers.js";
import {
  createChat,
  findChatBetweenTwoUsers,
  getChatByUuid,
  getChatsByMemberId,
} from "../models/chats.js";
import { getUserById, getUserByName } from "../models/users.js";

export async function createPrivateChat(userId, memberName) {
  const member = await getUserByName(memberName);
  if (!member) {
    throw new Error("USER_NOT_FOUND");
  }

  const existingChat = await findChatBetweenTwoUsers(userId, member.id);
  if (existingChat) {
    return existingChat;
  }

  const chat = await createChat(userId, member.id);

  return chat;
}

export async function removeChatForUser(chatUuid, userId) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new Error("CHAT_NOT_FOUND");
  }

  const member = await getChatMembership(chat.id, userId);
  if (!member) {
    throw new Error("NOT_CHAT_MEMBER");
  }

  return await markChatAsDeleted(chat.id, userId);
}

export async function getMyChats(userId) {
  const chats = await getChatsByMemberId(userId);

  return chats.map((chat) => ({
    ...chat,
    members: chat.members.map((member) => member.user),
  }));
}

export async function getChatWithMessages(chatUuid) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new Error("CHAT_NOT_FOUND");
  }

  const sanitizedChat = {
    ...chat,
    members: chat.members.map((member) => member.user),
  };

  return sanitizedChat;
}
