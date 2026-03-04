import * as SecureStore from "expo-secure-store";
import { SessionChecker } from "./session/SessionChecker";
import { RefreshJwtToken } from "./session/RefreshJwtToken";
export async function GetuserData() {
  const userId = await SessionChecker();
  console.log("User ID from session check:", userId);
  //   if (!userId) {
  //     console.error("No user ID found in session", "user:", userId);
  //   }

  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");

  console.log("the token used for fetching user data:", token);
  const res = await fetch(`http://localhost:3000/getUserInSession`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (res.ok) {
    const data = await res.json();
    console.log("User data fetched successfully:", data);
    if (res.status === 401) {
      await RefreshJwtToken(refreshToken);
      return;
    }
    if (!res.ok) {
      console.error("###Failed to fetch user data, status code:", res.status);
    }

    return data;
  } else {
    const errorData = await res.json();
    console.error("Failed to fetch user data:", errorData);

    return null;
  }
}
