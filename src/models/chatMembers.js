import prisma from "../../prisma/client.js";

export async function addChatMember(userId, chatId) {
  return await prisma.chatMembers.create({
    data: {
      userId,
      chatId,
    },
  });
}
