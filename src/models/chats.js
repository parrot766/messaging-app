import prisma from "../../prisma/client.js";

export async function createChat() {
  return await prisma.chat.create();
}

export async function findChatBetweenTwoUsers(userAId, userBId) {
  return await prisma.chat.findFirst({
    where: {
      AND: [
        { members: { some: { userId: userAId } } },
        { members: { some: { userId: userBId } } },
      ],
    },
    include: { members: true },
  });
}
