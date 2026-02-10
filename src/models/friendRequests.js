import prisma from "../../prisma/client.js";

export async function addFriendRequest(userId, friendId) {
  return await prisma.friendRequest.create({
    data: { requesterId: userId, addresseeId: friendId },
  });
}
