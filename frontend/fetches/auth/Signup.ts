type SignupBody = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
export async function signup(body: SignupBody) {
  console.log("Signup body:", body);
  console.log("Calling:", "http://localhost:3000/signup");
  const res = await fetch("http://localhost:3000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });

  const data = await res.json();

  console.log(data);

  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
