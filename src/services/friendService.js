import NotFoundError from "../errors/NotFoundError.js";
import {
  deleteFriendship,
  getFriendship,
  getUserFriends,
} from "../models/friends.js";

export async function getMyFriends(userId) {
  const friends = await getUserFriends(userId);

  return friends.map((f) => f.friend);
}

export async function unfriendUser(userId, friendName) {
  const friend = await getFriendship(userId, friendName);
  if (!friend) {
    throw new NotFoundError("Friendship not found");
  }

  await deleteFriendship(userId, friend.friendId);
}
