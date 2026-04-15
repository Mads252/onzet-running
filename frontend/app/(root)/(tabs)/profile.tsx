import ProfileInformation from "@/components/screens/profilePage/ProfileInformation";
import { View, Pressable, Text } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

const Profile = () => {
  return (
    <SafeAreaView>
      <View className=" absolute top-12 right-5 z-10 p-2 flex-row ">
        <Pressable onPress={() => router.push("/setting")}>
          <Image source={require("@/assets/icons/settingIcon.svg")} placeholder={"Go Back"} contentFit="cover" transition={1000} style={{ width: 25, height: 25 }} />
        </Pressable>
      </View>
      <ProfileInformation />
      <View className="px-8 py-4">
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
      </View>
    </SafeAreaView>
  );
};

export default Profile;
