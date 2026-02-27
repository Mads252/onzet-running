import * as SecureStore from "expo-secure-store";

export async function fetchProtected() {
  const token = await SecureStore.getItemAsync("token");
  console.log("Token retrieved from secure storage:", token);
  if (!token) {
    console.log("No token found");
    return;
  }

  const response = await fetch("http://localhost:3000/protected", {
    method: "GET",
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
  }
}
