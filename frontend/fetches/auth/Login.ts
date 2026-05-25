import {
  setSessionKeyAndValue,
  getSessionValue,
} from "@/utils/secureStorageExpo";
type LoginCheck = {
  email: string;
  password: string;
};
const API_URL = process.env.EXPO_PUBLIC_API_URL;
export async function Login(authLogin: LoginCheck) {
  console.log("Login body:", authLogin);

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(authLogin),
    credentials: "include",
  });

  const data = await res.json();

  // console.log(data);
  if (res.ok) {
    setSessionKeyAndValue({ key: "token", value: data.jwt_token });
    setSessionKeyAndValue({ key: "refreshToken", value: data.refreshToken });
    getSessionValue("token");
    getSessionValue("refreshToken");
  }
  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
