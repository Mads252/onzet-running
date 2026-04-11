type SignupBody = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function signup(body: SignupBody) {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
