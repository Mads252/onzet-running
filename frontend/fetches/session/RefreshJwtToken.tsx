import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function RefreshJwtToken(refreshToken: string | null) {
  if (!refreshToken) {
    return null;
  }
  console.log("Unauthorized, trying to refresh token...");
  // Attempt to refresh the token using the refresh token
  const refreshResponse = await fetch(`${API_URL}/refreshToken`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ refreshToken }),
  });

  if (refreshResponse.ok) {
    const refreshData = await refreshResponse.json();
    const newToken = refreshData.jwt_token;
    if (!newToken) {
      return null;
    }
    await SecureStore.setItemAsync("token", newToken);
    // Retry the original session check with the new token
    return newToken;
  } else {
    console.error("Failed to refresh token");
    router.push("/login");
    return;
  }
}
