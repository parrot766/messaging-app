import { createChat, findChatBetweenTwoUsers } from "../models/chats.js";
import { getUserByName } from "../models/users.js";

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
