import {
  deleteFriendship,
  getFriendByName,
  getUserFriends,
} from "../models/friends.js";

export async function getMyFriends(userId) {
  const friends = await getUserFriends(userId);

  return friends.map((f) => f.friend);
}

export async function unfriendUser(userId, friendName) {
  const friend = await getFriendByName(userId, friendName);
  if (!friend) {
    throw new Error("FRIEND_NOT_FOUND");
  }

  await deleteFriendship(userId, friend.friend.id);
}
