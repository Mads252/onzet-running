import * as ImagePicker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { decode } from "base64-arraybuffer";
import { supabase } from "./supabase";

export const pickAndUploadAvatar = async (userId: string) => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    throw new Error("Permission to access media library is required");
  }

  const pickerResult = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });

  if (pickerResult.canceled) return null;

  const image = pickerResult.assets[0];

  const imageRef = await ImageManipulator.manipulate(image.uri)
    .resize({ width: 512, height: 512 })
    .renderAsync();

  const processedImage = await imageRef.saveAsync({
    compress: 0.7,
    format: SaveFormat.JPEG,
    base64: true,
  });

  if (!processedImage.base64) {
    throw new Error("Could not convert image to base64");
  }

  const filePath = `public/${userId}/profile.jpg`;

  const { error } = await supabase.storage
    .from("profile_images")
    .upload(filePath, decode(processedImage.base64), {
      contentType: "image/jpeg",
      upsert: true,
    });

  if (error) throw error;

  const { data } = supabase.storage
    .from("profile_images")
    .getPublicUrl(filePath);

  return {
    path: filePath,
    publicUrl: data.publicUrl,
  };
};
