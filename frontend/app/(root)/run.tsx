import { View, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";

import LiveTrackingScreen from "@/components/testMap/LiveTrackingScreen";
import { router } from "expo-router";
import { useRecordRun } from "@/hooks/useRecordRunTracking";
import AllTackersInOne from "@/components/runCounter/AllTackersInOne";
import RunActionsContainer from "@/components/runCounter/RunActionsContainer";

const Run = () => {
  const {
    region,
    isTracking,
    runStatus,
    hasPermission,
    routeSegments,
    sessionPath,
    startRun,
    pauseRun,
    resumeRun,
    stopRun,
  } = useRecordRun();

  return (
    <View style={styles.container}>
      <View className=" absolute bottom-0  w-full z-10 px-8 py-9  bg-extra-dark ">
        <RunActionsContainer
          runStatus={runStatus}
          isTracking={isTracking}
          startRun={startRun}
          pauseRun={pauseRun}
          resumeRun={resumeRun}
          stopRun={stopRun}
        />
      </View>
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

      <View className="absolute bottom-40 self-center z-10 flex-row gap-2 w-fit mx-4">
        {/* This is the tracking numbers for the run */}
        <AllTackersInOne
          routeSegments={routeSegments}
          isTracking={isTracking}
        />
      </View>
      <View className="h-full">
        {/* This is the map */}
        <LiveTrackingScreen region={region} routeCoords={sessionPath} />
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
