import * as SecureStore from "expo-secure-store";

type Props = {
  key: string;
  value: string;
};
export async function setSessionKeyAndValue({ key, value }: Props) {
  await SecureStore.setItemAsync(key, value);
}

export async function getSessionValue(key: Props["key"]) {
  let result = await SecureStore.getItemAsync(key);

  if (result) {
    console.log("🔐 Here's your value 🔐 \n" + result);
  } else {
    console.log("No values stored under that key.");
  }
}
