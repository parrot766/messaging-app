import { getChatsByMemberId } from "../models/chats.js";

export function registerChatSocket(io) {
  io.on("connection", async (socket) => {
    console.log("User connected:", socket.user.id);

    const chats = await getChatsByMemberId(socket.user.id);

    for (const chat of chats) {
      socket.join(`chat:${chat.id}`);
    }

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.user.id);
    });
  });
}
