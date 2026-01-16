"use client";
import PrimaryBtn from "@/components/buttons/PrimaryBtn";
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
  const API_URL = process.env.EXPO_PUBLIC_API_URL;
  useEffect(() => {
    const userGet = async () => {
      try {
        const response = await fetch(`${API_URL}/users`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          // credentials: "include",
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
        <ThemedText key={i}>{data.user_email}</ThemedText>
      ))}
      <PrimaryBtn btn_text="Submit" />
    </>
  );
}
