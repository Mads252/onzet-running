const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function logout(refreshToken: string | null) {
  const res = await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
