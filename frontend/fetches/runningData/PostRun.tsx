export async function PostRun() {
  const res = await fetch("http://localhost:3000/run-result", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify("run data"),
    credentials: "include",
  });

  const data = await res.json();

  if (res.ok) {
  }
  if (!res.ok) throw new Error(data.error ?? `Run failed with status `);
  return data;
}
