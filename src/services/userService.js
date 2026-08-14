import { supabase } from "../config/supabaseClient.js";
import {
  getProfileByUserId,
  getProfileByUsername,
  updateProfile,
} from "../models/profiles.js";
import { findExistingRequest } from "../models/friendRequests.js";
import { getFriendship } from "../models/friends.js";
import NotFoundError from "../errors/NotFoundError.js";
import BadRequestError from "../errors/BadRequestError.js";

export async function getMyProfile(userId) {
  const user = await getProfileByUserId(userId);

  return user;
}

export async function getProfile(currentUserId, username) {
  const profile = await getProfileByUsername(username);

  if (!profile) {
    throw new NotFoundError("User does not exist");
  }

  let friendshipStatus = "NONE";

  const friendship = await getFriendship(currentUserId, profile.username);

  if (friendship) {
    friendshipStatus = "FRIENDS";
  } else {
    const friendRequest = await findExistingRequest(
      currentUserId,
      profile.userId,
    );

    if (friendRequest) {
      friendshipStatus =
        friendRequest.requesterId === currentUserId
          ? "REQUEST_SENT"
          : "REQUEST_RECEIVED";
    }
  }

  return { ...profile, friendshipStatus, friendship };
}

export async function updateMyProfile(updates, userId) {
  const updatedProfile = await updateProfile(updates, userId);

  return updatedProfile;
}

export async function uploadAvatarToSupabase(file, userId) {
  if (!file) {
    throw new BadRequestError("An image file is required");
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
