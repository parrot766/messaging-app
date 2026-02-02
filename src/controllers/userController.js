import { matchedData } from "express-validator";
import { getMyProfile, updateMyProfile } from "../services/userService.js";

export async function getUserProfile(req, res) {
  try {
    const userId = req.user.id;

    const user = await getMyProfile(userId);

    return res.status(200).json({ user });
  } catch (error) {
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
