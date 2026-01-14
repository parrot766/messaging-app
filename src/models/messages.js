import prisma from "../../prisma/client.js";

export async function createMessage(content, senderId, chatId) {
  return await prisma.message.create({
    data: {
      content,
      senderId,
      chatId,
    },
  });
}

export async function getMessageById(id) {
  return await prisma.message.findUnique({
    where: { id },
  });
}

export async function deleteMessage(id) {
  return await prisma.message.delete({
    where: { id },
  });
}
