import {
  acceptFriendRequest,
  getMyFriendRequests,
  rejectFriendRequest,
  sendFriendRequest,
} from "../services/friendRequestService.js";

export async function postFriendRequest(req, res) {
  try {
    const userId = req.user.id;
    const { friendName } = req.body;

    await sendFriendRequest(userId, friendName);

    return res.status(200).json({ message: "Friend request sent" });
  } catch (error) {
    console.log(error);
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "User not found" });
    }

    if (error.message === "ALREADY_FRIENDS") {
      return res.status(400).json({ error: "Already friends" });
    }

    if (error.message === "CANNOT_BEFRIEND_SELF") {
      return res.status(400).json({ error: "Cannot befriend self" });
    }

    if (error.message === "CANNOT_SEND_MULTIPLE_REQUESTS") {
      return res
        .status(403)
        .json({ error: "Cannot send multiple friend requests" });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getFriendRequests(req, res) {
  try {
    const userId = req.user.id;

    const requests = await getMyFriendRequests(userId);

    return res.status(200).json({ requests });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function postAcceptFriendRequest(req, res) {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);

    await acceptFriendRequest(userId, requestId);

    return res.sendStatus(204);
  } catch (error) {
    if (error.message === "REQUEST_NOT_FOUND") {
      return res.status(404).json({ error: "Friend request not found" });
    }

    if (error.message === "INVALID_REQUEST_STATE") {
      return res.status(400).json({ error: "Invalid request state" });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteFriendRequest(req, res) {
  try {
    const userId = req.user.id;
    const requestId = Number(req.params.id);

    await rejectFriendRequest(userId, requestId);

    return res.sendStatus(204);
  } catch (error) {
    if (error.message === "REQUEST_NOT_FOUND") {
      return res.status(404).json({ error: "Friend request not found" });
    }

    if (error.message === "INVALID_REQUEST_STATE") {
      return res.status(400).json({ error: "Invalid request state" });
    }

    return res.status(500).json({ error: "Internal server error" });
  }
}
