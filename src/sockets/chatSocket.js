export function registerChatSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.user.id);

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.user.id);
    });
  });
}
