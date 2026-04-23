import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const editProfile = () => {
  return (
    <SafeAreaView className=" bg-primary-950 h-full">
      <View className="p-10">
        <View className=" absolute top-12 left-5  z-10 p-2 flex-row items-center   ">
          <Pressable onPress={() => router.back()}>
            <Image source={require("@/assets/icons/arrowBackWhite.svg")} placeholder={"Go Back"} contentFit="cover" transition={1000} style={{ width: 25, height: 25 }} />
          </Pressable>
          <Text className=" text-primary-50 text-center">edit Profile</Text>
        </View>
      </View>
      <Text className=" bg-slate-50">New things</Text>
    </SafeAreaView>
  );
};

export default editProfile;
