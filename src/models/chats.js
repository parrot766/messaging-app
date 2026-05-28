import prisma from "../../prisma/client.js";

export async function createChat(userA, userB) {
  return await prisma.chat.create({
    data: {
      members: {
        create: [{ userId: userA }, { userId: userB }],
      },
    },
  });
}

export async function deleteChat(id) {
  return await prisma.chat.delete({
    where: { id },
  });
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

export async function getChatByUuid(uuid) {
  return await prisma.chat.findUnique({
    where: { uuid },
    include: {
      members: {
        include: {
          user: { select: { id: true, name: true, avatarUrl: true } },
        },
      },
      messages: true,
    },
  });
}

export async function getChatsByMemberId(memberId) {
  return await prisma.chat.findMany({
    where: {
      members: {
        some: { userId: memberId },
      },
    },
    include: {
      members: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatarUrl: true,
            },
          },
        },
      },
    },
  });
}
