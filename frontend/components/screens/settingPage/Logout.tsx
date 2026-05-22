import { Pressable, Text } from "react-native";
import { logout } from "@/fetches/auth/Logout";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";
const Logout = () => {
  const router = useRouter();
  const handleLogout = async () => {
    // console.log(data, "CHECK");

    try {
      const refreshToken = await SecureStore.getItemAsync("refreshToken");
      if (!refreshToken) {
        console.log("No refresh token found");
        return;
      }
      await logout(refreshToken);
      console.log("Logout successful");
      router.replace("/login");
      console.log("logput push");
    } catch (error) {
      console.error("Logout failed: Pls", error);
    }
  };
  return (
    <Pressable
      className="flex w-1/2 flex-row  justify-center items-center bg-primary-800 rounded-xl px-4 py-2"
      onPress={() => {
        handleLogout();
      }}
    >
      <Text className=" text-primary-50 font-Inter text-lg">Logout</Text>
    </Pressable>
  );
};

export default Logout;
