import { Stack } from "expo-router";

import "../global.css";
import { useFonts } from "expo-font";

export default function RootLayout() {
  const [loaded] = useFonts({
    BebasNeue: require("../assets/fonts/BebasNeue-Regular.ttf"),
    Inter: require("../assets/fonts/Inter-Regular.ttf"),
    InterItalic: require("../assets/fonts/Inter-Italic.ttf"),
  });

  if (!loaded) return null;

  return (
    <Stack>
      <Stack.Screen name="(root)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
    </Stack>
  );
}
