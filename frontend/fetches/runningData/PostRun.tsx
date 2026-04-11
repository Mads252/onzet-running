import * as SecureStore from "expo-secure-store";
import { SessionChecker } from "@/fetches/session/SessionChecker";
import { RefreshJwtToken } from "@/fetches/session/RefreshJwtToken";
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function PostRun(runData: any) {
  const userId = await SessionChecker();
  console.log("User ID from session check:", userId);

  console.log("##### run result check: what", runData);
  const token = await SecureStore.getItemAsync("token");
  const refreshToken = await SecureStore.getItemAsync("refreshToken");
  const res = await fetch(`${API_URL}/run-result`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(runData),
    credentials: "include",
  });

  const data = await res.json();

  if (res.ok) {
    const data = await res.json();
    if (res.status === 401) {
      await RefreshJwtToken(refreshToken);
      return;
    }
    if (!res.ok) {
      console.error("WE FAILED");
      // console.error("Failed to fetch user data, status code:", res.status);
    }

    return data;
  }
  if (!res.ok) throw new Error(data.error ?? `Run failed with status `);
  return data;
}
