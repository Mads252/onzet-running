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
  if (response.status === 401) {
    console.log("Unauthorized, trying to refresh token...");
    // Attempt to refresh the token using the refresh token
    const refreshResponse = await fetch("http://localhost:3000/refreshToken", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (refreshResponse.ok) {
      const refreshData = await refreshResponse.json();
      console.log("Refresh response data:", refreshData);
      const newToken = refreshData.jwt_token;
      console.log("Token refreshed successfully:", newToken);
      await SecureStore.setItemAsync("token", newToken);
      // Retry the original session check with the new token
      return await SessionChecker();
    } else {
      console.log("Failed to refresh token");
      return;
    }
  }

  if (response.ok) {
    const data = await response.json();
    console.log("Success:", data);
    console.log("user:", data.user.userId);
    const userId = data.user.userId;
    return userId;
  } else {
    const errorData = await response.json();
    console.error("Error:", errorData);
    console.log("Unauthorized");
    console.log("Failed to fetch :", errorData);
  }
}
