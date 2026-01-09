import prisma from "../../prisma/client.js";

export async function createChat() {
  return await prisma.chat.create();
}
