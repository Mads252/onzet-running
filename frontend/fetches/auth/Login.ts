type LoginCheck = {
  email: string;
  password: string;
};
export async function Login(authLogin: LoginCheck) {
  console.log("Login body:", authLogin);

  const res = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(authLogin),
    credentials: "include",
  });

  const data = await res.json();

  // console.log(data);
  if (res.ok) {
    console.log("!!!!!!!!!!!!!!!!!!");
    console.log("Login successful:", data.success);
    console.log("##########################");
    console.log("Login TOKEN:", data.jwt_token);
    console.log("Login TOKEN PLS");
  }
  if (!res.ok) throw new Error(data.error ?? `Signup failed with status `);
  return data;
}
