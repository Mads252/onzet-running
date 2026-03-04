import * as SecureStore from "expo-secure-store";
import { RefreshJwtToken } from "./RefreshJwtToken";

export async function SessionChecker() {
  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");
  if (!token) {
    console.log("No token found");
    return;
  }

  const response = await fetch("http://localhost:3000/sessionCheck", {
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
  }

  // const data = await response.json();

  // const userId = data.user.userId;
  // return userId;
  return null;
}
