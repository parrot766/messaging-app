import {
  acceptFriendRequest,
  getMyFriendRequests,
  rejectFriendRequest,
  sendFriendRequest,
} from "../services/friendRequestService.js";

export async function postFriendRequest(req, res, next) {
  try {
    const userId = req.user.id;
    const { friendName } = req.body;

    await sendFriendRequest(userId, friendName);

    return res.status(200).json({ message: "Friend request sent" });
  } catch (error) {
    next(error);
  }
}

export async function getFriendRequests(req, res, next) {
  try {
    const userId = req.user.id;

    const requests = await getMyFriendRequests(userId);

    return res.status(200).json({ requests });
  } catch (error) {
    next(error);
  }
}

export async function postAcceptFriendRequest(req, res, next) {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);

    await acceptFriendRequest(userId, requestId);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}

export async function deleteFriendRequest(req, res, next) {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);

    await rejectFriendRequest(userId, requestId);

    return res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}
