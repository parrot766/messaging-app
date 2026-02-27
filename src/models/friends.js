import prisma from "../../prisma/client.js";

export async function getUserFriends(userId) {
  return await prisma.friend.findMany({
    where: { userId },
    select: { friend: { select: { avatarUrl: true, name: true } } },
  });
}

export async function getFriendByName(userId, friendName) {
  return await prisma.friend.findFirst({
    where: { userId, friend: { name: friendName } },
    select: { friend: { select: { id: true, avatarUrl: true, name: true } } },
  });
}

export async function deleteFriendship(userId, friendId) {
  return prisma.$transaction([
    prisma.friend.delete({
      where: { userId_friendId: { userId, friendId } },
    }),
    prisma.friend.delete({
      where: { userId_friendId: { userId: friendId, friendId: userId } },
    }),
  ]);
}
