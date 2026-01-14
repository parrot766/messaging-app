import { body } from "express-validator";

export const validateMessage = [
  body("content")
    .trim()
    .notEmpty()
    .withMessage("Message can't be empty.")
    .isLength({ min: 1, max: 2000 })
    .withMessage("Message must be between 1 and 2000 characters."),
  body("chatUuid")
    .trim()
    .notEmpty()
    .withMessage("Chat uuid is required.")
    .isString()
    .withMessage("Chat uuid must be a string.")
    .isUUID()
    .withMessage("Chat uuid must be a valid uuid."),
];

export const validateMessageDeletion = [
  body("messageId")
    .trim()
    .notEmpty()
    .withMessage("Message id can't be empty.")
    .isInt()
    .withMessage("Message id must be a number."),
];
