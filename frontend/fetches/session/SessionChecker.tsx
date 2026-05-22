import * as SecureStore from "expo-secure-store";
import { RefreshJwtToken } from "./RefreshJwtToken";
import { router } from "expo-router";
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function SessionChecker() {
  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");
  if (!token) {
    console.log("No token found");
    return;
  }

  const response = await fetch(`${API_URL}/sessionCheck`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  if (response.status === 401) {
    return await RefreshJwtToken(refreshToken);
  }

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Error:", errorData);
    router.push("/login");
  }

  return null;
}
