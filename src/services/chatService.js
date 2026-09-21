import ForbiddenError from "../errors/ForbiddenError.js";
import NotFoundError from "../errors/NotFoundError.js";
import {
  getChatMembership,
  markChatAsDeleted,
  updateReadState,
} from "../models/chatMembers.js";
import {
  createChat,
  findChatBetweenTwoUsers,
  getChatByUuid,
  getChatsByMemberId,
} from "../models/chats.js";
import { getFriendship } from "../models/friends.js";
import { getUnreadMessagesCount } from "../models/messages.js";
import { getUserByName } from "../models/users.js";

export async function createPrivateChat(userId, memberName) {
  const member = await getUserByName(memberName);
  if (!member) {
    throw new NotFoundError("User does not exist");
  }

  const friendship = await getFriendship(userId, memberName);
  if (!friendship) {
    throw new ForbiddenError();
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
    throw new NotFoundError("Chat does not exist");
  }

  const member = await getChatMembership(chat.id, userId);
  if (!member) {
    throw new ForbiddenError();
  }

  return await markChatAsDeleted(chat.id, userId);
}

export async function getMyChats(userId) {
  const chats = await getChatsByMemberId(userId);
  const unreadCounts = await getUnreadMessagesCount(userId);

  const unreadCountsMap = new Map(
    unreadCounts.map((item) => [item.chatId, item.unreadCount]),
  );

  return chats.map((chat) => ({
    id: chat.id,
    uuid: chat.uuid,
    members: chat.members.map((member) => member.user),
    latestMessage: chat.messages[0] ?? null,
    unreadCount: unreadCountsMap.get(chat.id) ?? 0,
  }));
}

export async function getChatWithMessages(userId, chatUuid) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new NotFoundError("Chat does not exist");
  }

  const isParticipant = await getChatMembership(chat.id, userId);

  if (!isParticipant) {
    throw new ForbiddenError();
  }

  const sanitizedChat = {
    ...chat,
    members: chat.members.map((member) => ({
      ...member.user,
      lastReadAt: member.lastReadAt,
    })),
  };

  return sanitizedChat;
}

export async function markChatAsRead(chatUuid, userId) {
  const chat = await getChatByUuid(chatUuid);
  if (!chat) {
    throw new NotFoundError("Chat does not exist");
  }

  const isParticipant = await getChatMembership(chat.id, userId);
  if (!isParticipant) {
    throw new ForbiddenError();
  }

  return await updateReadState(chat.id, userId);
}
