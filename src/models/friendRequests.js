import prisma from "../../prisma/client.js";

export async function addFriendRequest(userId, friendId) {
  return await prisma.friendRequest.upsert({
    where: {
      requesterId_addresseeId: { requesterId: userId, addresseeId: friendId },
    },
    create: { requesterId: userId, addresseeId: friendId },
    update: { status: "PENDING" },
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
      status: "PENDING",
    },
  });
}

export async function findFriendRequests(userId) {
  return await prisma.friendRequest.findMany({
    where: { AND: [{ addresseeId: userId }, { status: "PENDING" }] },
    select: {
      requester: {
        select: { profile: { select: { avatarUrl: true, username: true } } },
      },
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
    prisma.friendship.createMany({
      data: [
        { userId: addresseeId, friendId: requesterId },
        { userId: requesterId, friendId: addresseeId },
      ],
    }),
  ]);
}

export async function removeFriendRequest(requesterId, addresseeId) {
  await prisma.friendRequest.delete({
    where: {
      requesterId_addresseeId: { requesterId, addresseeId },
    },
  });
}
