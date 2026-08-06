import prisma from "../../prisma/client.js";

export async function getUserFriends(userId) {
  return await prisma.friendship.findMany({
    where: { userId },
    select: { friend: { select: { avatarUrl: true, name: true } } },
  });
}

export async function getFriendship(userId, friendName) {
  return await prisma.friendship.findFirst({
    where: { userId, friend: { profile: { username: friendName } } },
  });
}

export async function deleteFriendship(userId, friendId) {
  return prisma.$transaction([
    prisma.friendship.delete({
      where: { userId_friendId: { userId, friendId } },
    }),
    prisma.friendship.delete({
      where: { userId_friendId: { userId: friendId, friendId: userId } },
    }),
  ]);
}
