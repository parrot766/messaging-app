import prisma from "../../prisma/client.js";

export async function createMessage(content, senderId, chatId) {
  const [message] = await prisma.$transaction([
    prisma.message.create({
      data: {
        content,
        senderId,
        chatId,
      },
    }),
    prisma.chat.update({
      where: { id: chatId },
      data: { lastMessageAt: new Date() },
    }),
  ]);

  return message;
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

export async function getUnreadMessagesCount(userId) {
  return prisma.$queryRaw`
    SELECT
      m."chatId",
      COUNT(*)::int AS "unreadCount"
    FROM "Message" m
    JOIN "ChatMembers" cm
      ON cm."chatId" = m."chatId"
    WHERE
      cm."userId" = ${userId}
      AND m."senderId" != ${userId}
      AND (
        cm."lastReadAt" IS NULL
        OR m."createdAt" > cm."lastReadAt"
      )
    GROUP BY m."chatId"
  `;
}
