import prisma from "../../prisma/client.js";

export async function addFriendRequest(userId, friendId) {
  return await prisma.friendRequest.create({
    data: { requesterId: userId, addresseeId: friendId },
  });
}

export async function getFriendRequestById(id) {
  return await prisma.friendRequest.findUnique({
    where: { id },
  });
}

export async function findExistingRequest(userId, friendId) {
  return await prisma.friendRequest.findFirst({
    where: {
      OR: [
        { requesterId: userId, addresseeId: friendId },
        { requesterId: friendId, addresseeId: userId },
      ],
    },
  });
}

export async function findFriendRequests(userId) {
  return await prisma.friendRequest.findMany({
    where: { AND: [{ addresseeId: userId }, { status: "PENDING" }] },
    select: {
      requester: { select: { avatarUrl: true, name: true } },
      createdAt: true,
      id: true,
    },
  });
}

export async function updateFriendRequestStatus(requesterId, addresseeId) {
  await prisma.$transaction([
    prisma.friendRequest.update({
      where: { requesterId_addresseeId: { requesterId, addresseeId } },
      data: { status: "ACCEPTED" },
    }),
    prisma.friend.createMany({
      data: [
        { userId: addresseeId, friendId: requesterId },
        { userId: requesterId, friendId: addresseeId },
      ],
    }),
  ]);
}
