import * as SecureStore from "expo-secure-store";
import { SessionChecker } from "./session/SessionChecker";
import { RefreshJwtToken } from "./session/RefreshJwtToken";
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function GetFriedsRunStats() {
  const userId = await SessionChecker();
  console.log("User ID from session check:", userId);

  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");

  const res = await fetch(`${API_URL}/friends-stats`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (res.ok) {
    const data = await res.json();
    if (res.status === 401) {
      await RefreshJwtToken(refreshToken);
      return;
    }
    if (!res.ok) {
      console.error("Failed to fetch user data, status code:", res.status);
    }

    return data;
  } else {
    const errorData = await res.json();
    console.error("Failed to fetch user data:", errorData);

    return null;
  }
}
