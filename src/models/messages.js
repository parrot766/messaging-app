import prisma from "../../prisma/client.js";

export async function createMessage(content, senderId, chatId) {
  await prisma.message.create({
    data: {
      content,
      senderId,
      chatId,
    },
  });
}
