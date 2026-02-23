import prisma from "../../prisma/client.js";

export async function getUserFriends(userId) {
  return await prisma.friend.findMany({
    where: { userId },
    select: { friend: { select: { avatarUrl: true, name: true } } },
  });
}
