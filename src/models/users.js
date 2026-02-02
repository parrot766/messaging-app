import prisma from "../../prisma/client.js";
import bcrypt from "bcryptjs";

export async function createUser(name, email, password) {
  await prisma.user.create({
    data: {
      name,
      email,
      password: await bcrypt.hash(password, 10),
    },
  });
}

export async function getUserByName(name) {
  return await prisma.user.findUnique({
    where: { name },
  });
}

export async function getUserByEmail(email) {
  return await prisma.user.findUnique({
    where: { email },
  });
}

export async function getUserById(id) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function deleteUser(username) {
  await prisma.user.delete({
    where: { name: username },
  });
}

export async function getUserByIdPublic(id) {
  return await prisma.user.findUnique({
    where: { id },
    select: { avatarUrl: true, name: true, bio: true },
  });
}

export async function updateUserProfile(updates, userId) {
  return await prisma.user.update({
    where: { id: userId },
    data: updates,
    select: { avatarUrl: true, name: true, bio: true },
  });
}
