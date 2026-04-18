import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
const ButtonBorderGradient = () => {
  return (
    <LinearGradient
      colors={["#CF414B", "#852170"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        borderRadius: 9999,
        padding: 2,
      }}
    >
      <Pressable className="flex flex-row gap-2 justify-center items-center bg-primary-950 rounded-full px-4 py-2" onPress={() => router.push("/addFreinds")}>
        <Image style={{ width: 20, height: 20 }} source={require("@/assets/icons/addFriends.svg")} />
        <Text className="text-primary-50 font-Inter text-lg">Add friends</Text>
      </Pressable>
    </LinearGradient>
  );
};

export default ButtonBorderGradient;
