import prisma from "../../prisma/client.js";

export async function getProfileByUsername(username) {
  return await prisma.profile.findUnique({
    where: { username },
  });
}

export async function getProfileByUserId(userId) {
  return await prisma.profile.findUnique({
    where: { userId },
  });
}

export async function updateProfile(updates, userId) {
  return await prisma.profile.update({
    where: { userId },
    data: updates,
  });
}
