import { param } from "express-validator";

export const validateChatDeletion = [
  param("chatUuid")
    .trim()
    .notEmpty()
    .withMessage("Chat uuid is required.")
    .isString()
    .withMessage("Chat uuid must be a string.")
    .isUUID()
    .withMessage("Chat uuid must be a valid uuid."),
];

export const validateGetChat = [
  param("chatUuid")
    .trim()
    .notEmpty()
    .withMessage("Chat uuid is required.")
    .isString()
    .withMessage("Chat uuid must be a string.")
    .isUUID()
    .withMessage("Chat uuid must be a valid uuid."),
];
