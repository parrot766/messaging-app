import { getUserByIdPublic, updateUserProfile } from "../models/users.js";

export async function getMyProfile(userId) {
  const user = await getUserByIdPublic(userId);

  return user;
}

export async function updateMyProfile(updates, userId) {
  const bio = await updateUserProfile(updates, userId);

  return bio;
}
