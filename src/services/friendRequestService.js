import {
  addFriendRequest,
  removeFriendRequest,
  findExistingRequest,
  findFriendRequests,
  getFriendRequestById,
  updateFriendRequestStatus,
} from "../models/friendRequests.js";
import { getFriendship } from "../models/friends.js";
import { getUserByIdPublic, getUserByName } from "../models/users.js";

export async function sendFriendRequest(userId, friendName) {
  const friend = await getUserByName(friendName);
  if (!friend) {
    throw new Error("USER_NOT_FOUND");
  }

  if (userId === friend.id) {
    throw new Error("CANNOT_BEFRIEND_SELF");
  }

  const friendship = await getFriendship(userId, friendName);
  if (friendship) {
    throw new Error("ALREADY_FRIENDS");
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

export async function acceptFriendRequest(userId, requestId) {
  const request = await getFriendRequestById(requestId);
  if (!request || request.addresseeId !== userId) {
    throw new Error("REQUEST_NOT_FOUND");
  }

  if (request.status !== "PENDING") {
    throw new Error("INVALID_REQUEST_STATE");
  }

  await updateFriendRequestStatus(request.requesterId, userId);
}

export async function rejectFriendRequest(userId, requestId) {
  const request = await getFriendRequestById(requestId);
  if (!request || request.addresseeId !== userId) {
    throw new Error("REQUEST_NOT_FOUND");
  }

  if (request.status !== "PENDING") {
    throw new Error("INVALID_REQUEST_STATE");
  }

  await removeFriendRequest(request.requesterId, userId);
}
