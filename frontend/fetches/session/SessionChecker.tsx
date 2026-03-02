import * as SecureStore from "expo-secure-store";

export async function SessionChecker() {
  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");
  console.log("Retrieved token:", token);
  console.log("Retrieved refresh token:", refreshToken);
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

  if (response.ok) {
    const data = await response.json();
    console.log("Success:", data);
  } else {
    console.log("Unauthorized");
    console.log("Failed to fetch :", response);
  }
}
