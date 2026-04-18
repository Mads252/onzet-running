import ProfileInformation from "@/components/screens/profilePage/ProfileInformation";
import { View, Pressable } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import ButtonBorderGradient from "@/components/buttons/ButtonBorderGradient";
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
        <ButtonBorderGradient />
      </View>
    </SafeAreaView>
  );
};

export default Profile;
