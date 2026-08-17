import BadRequestError from "../errors/BadRequestError.js";
import ForbiddenError from "../errors/ForbiddenError.js";
import NotFoundError from "../errors/NotFoundError.js";
import {
  addFriendRequest,
  removeFriendRequest,
  findExistingRequest,
  findFriendRequests,
  getFriendRequestById,
  updateFriendRequestStatus,
} from "../models/friendRequests.js";
import { getFriendship } from "../models/friends.js";
import { getUserByName } from "../models/users.js";

export async function sendFriendRequest(userId, friendName) {
  const friend = await getUserByName(friendName);
  if (!friend) {
    throw new NotFoundError("User not found");
  }

  if (userId === friend.id) {
    throw new BadRequestError("Cannot befriend self");
  }

  const friendship = await getFriendship(userId, friendName);
  if (friendship) {
    throw new BadRequestError("Already friends");
  }

  const requestExists = await findExistingRequest(userId, friend.id);
  if (requestExists) {
    throw new ForbiddenError("Cannot send multiple friend requests");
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
    throw new NotFoundError("Friend request not found");
  }

  if (request.status !== "PENDING") {
    throw new BadRequestError("Invalid request state");
  }

  await updateFriendRequestStatus(request.requesterId, userId);
}

export async function rejectFriendRequest(userId, requestId) {
  const request = await getFriendRequestById(requestId);
  if (!request || request.addresseeId !== userId) {
    throw new NotFoundError("Friend request not found");
  }

  if (request.status !== "PENDING") {
    throw new BadRequestError("Invalid request state");
  }

  await removeFriendRequest(request.requesterId, userId);
}
