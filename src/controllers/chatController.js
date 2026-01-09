import { createPrivateChat } from "../services/chatService.js";

export async function postCreateChat(req, res) {
  try {
    const { memberName } = req.body;
    const userId = req.user.id;

    const chat = await createPrivateChat(userId, memberName);

    return res.status(201).json({ chat });
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "User does not exist." });
    }

    console.error(error);
    return res.status(500).json({ error: "Internal server error." });
  }
}
