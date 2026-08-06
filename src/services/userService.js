import { supabase } from "../config/supabaseClient.js";
import {
  getProfileByUserId,
  getProfileByUsername,
  updateProfile,
} from "../models/profiles.js";

export async function getMyProfile(userId) {
  const user = await getProfileByUserId(userId);

  return user;
}

export async function getProfile(username) {
  const user = await getProfileByUsername(username);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  return user;
}

export async function updateMyProfile(updates, userId) {
  const updatedProfile = await updateProfile(updates, userId);

  return updatedProfile;
}

export async function uploadAvatarToSupabase(file, userId) {
  if (!file) {
    throw new Error("NO_FILE_UPLOADED");
  }

  const fileExt = file.originalname.split(".").pop();
  const fileName = `${userId}/${crypto.randomUUID()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("user-avatar")
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: true,
    });

  if (error) {
    throw new Error("UPLOAD_FAILED");
  }

  const { data } = supabase.storage.from("user-avatar").getPublicUrl(fileName);

  const avatarUrl = data.publicUrl;

  return avatarUrl;
}
