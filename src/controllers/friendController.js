import { getMyFriends } from "../services/friendService.js";

export async function getFriendsList(req, res) {
  try {
    const userId = req.user.id;

    const friends = await getMyFriends(userId);

    return res.status(200).json({ friends });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error." });
  }
}
