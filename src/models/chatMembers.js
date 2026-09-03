import prisma from "../../prisma/client.js";

export async function addChatMember(userId, chatId) {
  return await prisma.chatMembers.create({
    data: {
      userId,
      chatId,
    },
  });
}

export async function getChatMembership(chatId, userId) {
  return await prisma.chatMembers.findUnique({
    where: {
      userId_chatId: { chatId, userId },
    },
  });
}

export async function markChatAsDeleted(chatId, userId) {
  return await prisma.chatMembers.update({
    where: {
      userId_chatId: { chatId, userId },
    },
    data: { deletedAt: new Date() },
  });
}

export async function updateReadState(chatId, userId) {
  return await prisma.chatMembers.update({
    where: { userId_chatId: { chatId, userId } },
    data: { lastReadAt: new Date() },
  });
}
