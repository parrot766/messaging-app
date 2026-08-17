import { getMyFriends, unfriendUser } from "../services/friendService.js";

export async function getFriendsList(req, res, next) {
  try {
    const userId = req.user.id;

    const friends = await getMyFriends(userId);

    return res.status(200).json({ friends });
  } catch (error) {
    next(error);
  }
}

export async function deleteFriend(req, res, next) {
  try {
    const userId = req.user.id;
    const friendName = req.params.username;

    await unfriendUser(userId, friendName);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}
