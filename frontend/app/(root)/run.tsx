import { View, StyleSheet, Pressable, Text } from "react-native";
import LiveTrackingScreen from "@/components/testMap/LiveTrackingScreen";
import { router } from "expo-router";

import { useRecordRun } from "@/hooks/recordRun";

const Run = () => {
  const { region, routeCoords, isTracking, runStatus, hasPermission, startRun, pauseRun, resumeRun, stopRun } = useRecordRun();

  return (
    <View style={styles.container}>
      <View className=" absolute bottom-10 left-10 right-0 z-10 p-4 flex-row gap-2 ">
        <View className="  z-10 p-4 flex-row bg-amber-500 rounded-lg ">
          <Pressable onPress={() => startRun()}>
            <Text>Start Run</Text>
          </Pressable>
        </View>
        <View className="  z-10 p-4 flex-row bg-amber-500 rounded-lg ">
          <Pressable onPress={isTracking ? pauseRun : resumeRun}>
            <Text>{isTracking ? "Pause Run" : "Resume Run"}</Text>
          </Pressable>
        </View>
        <View className="  z-10 p-4 flex-row bg-amber-500 rounded-lg ">
          <Pressable onPress={() => stopRun()}>
            <Text>Stop run</Text>
          </Pressable>
        </View>
      </View>
      <View className=" absolute top-12 left-5  z-10 p-4 flex-row bg-red-500 rounded-lg ">
        <Pressable onPress={() => router.back()}>
          <Text>Close</Text>
        </Pressable>
      </View>

      <View className="h-full">
        <LiveTrackingScreen region={region} routeCoords={routeCoords} />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapWrapper: {
    flex: 1,
  },
});

export default Run;
