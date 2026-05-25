import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRunResult } from "@/hooks/globalsHooks/useRunResult";
import { PostRun } from "@/fetches/runningData/PostRun";
const EndRun = () => {
  const { runData } = useRunResult();

  return (
    <SafeAreaView>
      <View className=" absolute top-12 left-5 border-primary-600 border-2  z-10 p-2 flex-row bg-extra-dark rounded-full ">
        <Pressable onPress={() => router.back()}>
          <Image
            source={require("@/assets/icons/arrowBack.svg")}
            placeholder={"Go Back"}
            contentFit="cover"
            transition={1000}
            style={{ width: 25, height: 25 }}
          />
        </Pressable>
      </View>
      <View className="flex justify-center justify-items-center h-full w-full items-center">
        <Text>End of run</Text>
        <Pressable
          className="p-5 bg-accent-primary_accent rounded-full"
          onPress={() => {
            console.log("PostRun is send:", runData);
            PostRun({ runData });
            router.dismissAll();
          }}
        >
          <Text className=" text-primary-50 font-InterSemiBold">
            Uploade Run
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default EndRun;
