import { getUserByIdPublic } from "../models/users.js";

export async function getMyProfile(userId) {
  const user = await getUserByIdPublic(userId);

  return user;
}
