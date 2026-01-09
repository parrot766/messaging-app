import { addChatMember } from "../models/chatMembers.js";
import { createChat, findChatBetweenTwoUsers } from "../models/chats.js";
import { getUserByName } from "../models/users.js";
import jwt from "jsonwebtoken";

export async function postCreateChat(req, res) {
  const { memberName } = req.body;

  const member = await getUserByName(memberName);

  if (!member) {
    return res.status(404).json({ error: "User does not exist." });
  }

  jwt.verify(req.token, process.env.JWT_SECRET, async (err, data) => {
    if (err) {
      console.log(req.token);
      return res.status(401).json({ error: "Unauthorized" });
    } else {
      try {
        const existingChat = await findChatBetweenTwoUsers(
          data.user.id,
          member.id
        );

        if (existingChat) {
          return res.status(409).json({ chat: existingChat });
        }

        const chat = await createChat();
        await addChatMember(data.user.id, chat.id);
        await addChatMember(member.id, chat.id);

        return res.json({ chat });
      } catch (error) {
        console.error(error);
      }
    }
  });
}
