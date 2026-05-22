import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="signup_step_2" options={{ headerShown: false }} />
      <Stack.Screen name="signup_step_3" options={{ headerShown: false }} />
    </Stack>
  );
}
