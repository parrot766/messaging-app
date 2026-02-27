import { getMyFriends, unfriendUser } from "../services/friendService.js";

export async function getFriendsList(req, res) {
  try {
    const userId = req.user.id;

    const friends = await getMyFriends(userId);

    return res.status(200).json({ friends });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function deleteFriend(req, res) {
  try {
    const userId = req.user.id;
    const friendName = req.params.username;

    await unfriendUser(userId, friendName);

    return res.sendStatus(204);
  } catch (error) {
    if (error.message === "FRIEND_NOT_FOUND") {
      return res.status(404).json({ error: "Not friends with this user" });
    }

    return res.status(500).json({ error: "Internal server error." });
  }
}
