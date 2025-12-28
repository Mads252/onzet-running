"use client";
import { ThemedText } from "@/components/themed-text";
import { useState, useEffect } from "react";

type User = {
  user_id: number;
  user_username: string;
  user_email: string;
  user_password: string;
};
export default function TabTwoScreen() {
  const [data, setData] = useState<User[]>([]);
  useEffect(() => {
    const userGet = async () => {
      try {
        const response = await fetch("http://192.168.1.140:3000/users", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    userGet();
  }, []);
  if (!data) {
    return <ThemedText>Loading...</ThemedText>;
  }
  return (
    <>
      <ThemedText>Yessss it works</ThemedText>
      <ThemedText>d it works</ThemedText>
      <ThemedText>d it works</ThemedText>
      <ThemedText>d it works</ThemedText>
      {data.map((data, i) => (
        <ThemedText key={i}>{data.user_username}</ThemedText>
      ))}
    </>
  );
}
