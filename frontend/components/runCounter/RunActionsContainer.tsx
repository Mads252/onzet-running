import { View, Pressable, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
type RunActions = {
  isTracking: boolean;
  runStatus: string;
  pauseRun: () => Promise<void>;
  resumeRun: () => Promise<void>;
  startRun: () => Promise<void>;
  stopRun: () => Promise<void>;
};
const RunActionsContainer = ({
  runStatus,
  isTracking,
  pauseRun,
  resumeRun,
  startRun,
  stopRun,
}: RunActions) => {
  return (
    <View className="justify-center flex-row gap-2 ">
      {runStatus === "idle" && (
        <LinearGradient
          className="flex-1"
          style={{ borderRadius: 100, overflow: "hidden", flex: 1 }}
          // Button Linear Gradient
          colors={["#852170", "#CF414B"]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View className="  z-10 p-4 flex-row rounded-lg  text-center ">
            <Pressable className="w-full" onPress={() => startRun()}>
              <Text className="text-primary-50 text-center text-lg font-InterSemiBold py-1">
                Start Run
              </Text>
            </Pressable>
          </View>
        </LinearGradient>
      )}
      {["running", "paused"].includes(runStatus) && (
        <LinearGradient
          className="flex-1"
          style={{ borderRadius: 100, overflow: "hidden", flex: 1 }}
          // Button Linear Gradient
          colors={["#852170", "#CF414B"]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <View className="  z-10 p-4 flex-row rounded-lg flex-1 ">
            <Pressable
              className="w-full"
              onPress={isTracking ? pauseRun : resumeRun}
            >
              <Text className="text-primary-50 text-center text-lg font-InterSemiBold py-1">
                {isTracking ? "Pause Run" : "Resume Run"}
              </Text>
            </Pressable>
          </View>
        </LinearGradient>
      )}
      {runStatus === "paused" && (
        <View className="z-10 p-4 flex-row bg-primary-500 rounded-full ">
          <Pressable
            onPress={async () => {
              await stopRun();
              router.push("/endRun");
            }}
          >
            <Text className="text-primary-50 text-center text-lg font-InterSemiBold py-1">
              Stop run
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default RunActionsContainer;
