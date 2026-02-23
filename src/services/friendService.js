import { getUserFriends } from "../models/friends.js";

export async function getMyFriends(userId) {
  const friends = await getUserFriends(userId);

  return friends.map((f) => f.friend);
}
