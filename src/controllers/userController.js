import { matchedData } from "express-validator";
import {
  getMyProfile,
  getProfile,
  updateMyProfile,
  uploadAvatarToSupabase,
} from "../services/userService.js";

export async function getUserProfile(req, res) {
  try {
    const userId = req.user.id;

    const user = await getMyProfile(userId);

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function getProfileInformation(req, res) {
  try {
    const currentUserId = req.user.id;
    const { username } = matchedData(req);

    const profile = await getProfile(currentUserId, username);

    return res.status(200).json(profile);
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function patchUserProfile(req, res) {
  try {
    const userId = req.user.id;
    const updates = matchedData(req);

    const user = await updateMyProfile(updates, userId);

    return res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function postUserAvatar(req, res) {
  try {
    const file = req.file;
    const userId = req.user.id;

    const avatarUrl = await uploadAvatarToSupabase(file, userId);
    const updatedProfile = await updateMyProfile({ avatarUrl }, userId);

    return res.status(200).json({ user: updatedProfile });
  } catch (error) {
    if (error.message === "NO_FILE_UPLOADED") {
      return res
        .status(400)
        .json([{ path: "_form", msg: "An image file is required" }]);
    }
    return res.status(500).json({ error: "Internal server error." });
  }
}
