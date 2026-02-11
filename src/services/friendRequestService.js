import {
  addFriendRequest,
  findExistingRequest,
  findFriendRequests,
} from "../models/friendRequests.js";
import { getUserByIdPublic, getUserByName } from "../models/users.js";

export async function sendFriendRequest(userId, friendName) {
  const friend = await getUserByName(friendName);
  if (!friend) {
    throw new Error("USER_NOT_FOUND");
  }

  if (userId === friend.id) {
    throw new Error("CANNOT_BEFRIEND_SELF");
  }

  const requestExists = await findExistingRequest(userId, friend.id);
  if (requestExists) {
    throw new Error("CANNOT_SEND_MULTIPLE_REQUESTS");
  }

  await addFriendRequest(userId, friend.id);
}

export async function getMyFriendRequests(userId) {
  const requests = await findFriendRequests(userId);

  return requests;
}
