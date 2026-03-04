type SignupBody = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
export async function signup(body: SignupBody) {
  const res = await fetch("http://localhost:3000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
