import { getUserByName, getUserByEmail, createUser } from "../models/users.js";

export async function signupUser(name, email, password) {
  const userExists =
    (await getUserByName(name)) || (await getUserByEmail(email));

  if (userExists) {
    throw new Error("USER_ALREADY_EXISTS");
  }

  await createUser(name, email, password);
}
