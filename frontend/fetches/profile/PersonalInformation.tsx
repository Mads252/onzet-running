import * as SecureStore from "expo-secure-store";
import { SessionChecker } from "@/fetches/session/SessionChecker";
import { RefreshJwtToken } from "@/fetches/session/RefreshJwtToken";
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function PersonalInformation() {
  const userId = await SessionChecker();
  console.log("User ID from session check:", userId);

  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");

  const res = await fetch(`${API_URL}/profileInfo`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (res.ok) {
    const data = await res.json();
    console.log("Profile information response data:", data);
    if (res.status === 401) {
      await RefreshJwtToken(refreshToken);
      return;
    }
    if (!res.ok) {
      console.error("Failed to fetch user data, status code:", res.status);
    }
    const userData = data?.profileInfo?.[0];
    const friendCount = data?.friendCount;
    if (!userData) {
      console.warn(
        "No personal profile information data found in response:",
        data
      );
      return null;
    }
    if (!friendCount) {
      console.error("Failed to fetch friend count, status code:", res.status);
    }
    return { userData, friendCount };
  } else {
    const errorData = await res.json();
    console.error("Failed to fetch user data:", errorData);

    return null;
  }
}
