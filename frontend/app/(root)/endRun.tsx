import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
const EndRun = () => {
  return (
    <SafeAreaView>
      <View className=" absolute top-12 left-5 border-primary-600 border-2  z-10 p-2 flex-row bg-extra-dark rounded-full ">
        <Pressable onPress={() => router.back()}>
          <Image source={require("@/assets/icons/arrowBack.svg")} placeholder={"Go Back"} contentFit="cover" transition={1000} style={{ width: 25, height: 25 }} />
        </Pressable>
      </View>
      <Text>End of run</Text>
      <Pressable className="p-5" onPress={() => router.dismissAll()}>
        <Text>Uploade Run</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default EndRun;
