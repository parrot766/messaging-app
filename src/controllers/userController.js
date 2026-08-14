import { matchedData } from "express-validator";
import {
  getMyProfile,
  getProfile,
  updateMyProfile,
  uploadAvatarToSupabase,
} from "../services/userService.js";

export async function getUserProfile(req, res, next) {
  try {
    const userId = req.user.id;

    const user = await getMyProfile(userId);

    return res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

export async function getProfileInformation(req, res, next) {
  try {
    const currentUserId = req.user.id;
    const { username } = matchedData(req);

    const profile = await getProfile(currentUserId, username);

    return res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
}

export async function patchUserProfile(req, res, next) {
  try {
    const userId = req.user.id;
    const updates = matchedData(req);

    const user = await updateMyProfile(updates, userId);

    return res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

export async function postUserAvatar(req, res, next) {
  try {
    const file = req.file;
    const userId = req.user.id;

    const avatarUrl = await uploadAvatarToSupabase(file, userId);
    const updatedProfile = await updateMyProfile({ avatarUrl }, userId);

    return res.status(200).json({ user: updatedProfile });
  } catch (error) {
    next(error);
  }
}
