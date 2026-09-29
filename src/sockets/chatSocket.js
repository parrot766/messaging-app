import { getChatByUuid, getChatsByMemberId } from "../models/chats.js";
import { markChatAsRead } from "../services/chatService.js";
import { removeMessage, sendMessage } from "../services/messageService.js";

const onlineUsers = new Map();

export function registerChatSocket(io) {
  io.on("connection", async (socket) => {
    const userId = socket.user.id;

    const connections = onlineUsers.get(userId) ?? 0;
    onlineUsers.set(userId, connections + 1);

    if (connections === 0) {
      io.emit("user-online", { userId });
    }

    console.log("User connected:", userId);

    const chats = await getChatsByMemberId(userId);

    for (const chat of chats) {
      socket.join(`chat:${chat.id}`);
    }

    socket.on("send-message", async ({ chatUuid, content }, callback) => {
      try {
        const message = await sendMessage(content, userId, chatUuid);

        io.to(`chat:${message.chatId}`).emit("new-message", message);

        callback({ success: true });
      } catch (error) {
        callback({ success: false, error: error.message });
      }
    });

    socket.on("typing", ({ chatId }) => {
      socket.to(`chat:${chatId}`).emit("user-typing", {
        userId,
        chatId,
      });
    });

    socket.on("stop-typing", ({ chatId }) => {
      socket.to(`chat:${chatId}`).emit("user-stop-typing", {
        userId,
        chatId,
      });
    });

    socket.on("get-online-users", () => {
      socket.emit("online-users", [...onlineUsers.keys()]);
    });

    socket.on("mark-read", async ({ chatUuid }, callback) => {
      try {
        const chatMember = await markChatAsRead(chatUuid, socket.user.id);

        const chat = await getChatByUuid(chatUuid);

        io.to(`chat:${chat.id}`).emit("message-read", {
          userId: socket.user.id,
          lastReadAt: chatMember.lastReadAt,
        });

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          error: error.message,
        });
      }
    });

    socket.on("delete-message", async ({ messageId }, callback) => {
      try {
        const deletedMessage = await removeMessage(messageId, userId);

        io.to(`chat:${deletedMessage.chatId}`).emit("message-deleted", {
          messageId: deletedMessage.id,
        });

        callback({ success: true });
      } catch (error) {
        callback({ success: false, error: error.message });
      }
    });

    socket.on("disconnect", () => {
      const connections = onlineUsers.get(userId);

      if (connections === 1) {
        onlineUsers.delete(userId);
        io.emit("user-offline", { userId });
      } else {
        onlineUsers.set(userId, connections - 1);
      }

      console.log("User disconnected:", userId);
    });
  });
}
