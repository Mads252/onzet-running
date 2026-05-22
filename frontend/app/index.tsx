import { Redirect } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";

export default function Index() {
  const [hasToken, setHasToken] = useState<boolean | null>(null);

  useEffect(() => {
    SecureStore.getItemAsync("token").then((token) => {
      setHasToken(!!token);
    });
  }, []);

  if (hasToken === null) return null;

  return <Redirect href={hasToken ? "/(root)/(tabs)" : "/(auth)/login"} />;
}
