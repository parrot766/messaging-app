import { getChatsByMemberId } from "../models/chats.js";
import { sendMessage } from "../services/messageService.js";

export function registerChatSocket(io) {
  io.on("connection", async (socket) => {
    console.log("User connected:", socket.user.id);

    const chats = await getChatsByMemberId(socket.user.id);

    for (const chat of chats) {
      socket.join(`chat:${chat.id}`);
    }

    socket.on("send-message", async ({ chatUuid, content }, callback) => {
      try {
        const message = await sendMessage(content, socket.user.id, chatUuid);

        io.to(`chat:${message.chatId}`).emit("new-message", message);

        callback({ success: true });
      } catch (error) {
        callback({ success: false, error: error.message });
      }
    });

    socket.on("typing", ({ chatId }) => {
      socket.to(`chat:${chatId}`).emit("user-typing", {
        userId: socket.user.id,
      });
    });

    socket.on("stop-typing", ({ chatId }) => {
      socket.to(`chat:${chatId}`).emit("user-stop-typing", {
        userId: socket.user.id,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.user.id);
    });
  });
}
