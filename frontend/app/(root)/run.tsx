import { View, StyleSheet, Pressable, Text } from "react-native";
import LiveTrackingScreen from "@/components/testMap/LiveTrackingScreen";
import { router } from "expo-router";
import * as Location from "expo-location";
import { useRef, useState, useEffect } from "react";

const Run = () => {
  const subRef = useRef<Location.LocationSubscription | null>(null);
  const [region, setRegion] = useState<any>(null);
  const [routeCoords, setRouteCoords] = useState<any[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "paused">("idle");

  useEffect(() => {
    const requestPermission = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setHasPermission(false);
        return;
      }

      setHasPermission(true);

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;
      await startingPosition();
      setRegion({
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    };

    const checkPermission = async () => {
      const { status } = await Location.getForegroundPermissionsAsync();

      if (status === "granted") {
        setHasPermission(true);

        const loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;

        await startingPosition();
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      } else {
        await requestPermission();
      }
    };

    checkPermission();

    return () => {
      subRef.current?.remove();
      console.log("sub is removed");
    };
  }, []);
  const beginTracking = async () => {
    subRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 2000,
        distanceInterval: 3,
      },
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setRouteCoords((prev) => [...prev, { latitude, longitude }]);
        setRegion((prev: any) =>
          prev
            ? { ...prev, latitude, longitude }
            : {
                latitude,
                longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              },
        );
      },
    );
  };

  // Starting position is to get the users location
  // as soon as they go in to the map
  // so they can see them self instantly
  const startingPosition = async () => {
    subRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Highest,
        timeInterval: 3000,
        distanceInterval: 5,
      },
      (pos) => {
        const { latitude, longitude } = pos.coords;

        setRegion((prev: any) =>
          prev
            ? { ...prev, latitude, longitude }
            : {
                latitude,
                longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              },
        );
      },
    );
  };
  const startRun = async () => {
    // const { status } = await Location.requestForegroundPermissionsAsync();
    // if (status !== "granted") return;

    // const loc = await Location.getCurrentPositionAsync({});
    // const { latitude, longitude } = loc.coords;

    // setRegion({
    //   latitude,
    //   longitude,
    //   latitudeDelta: 0.01,
    //   longitudeDelta: 0.01,
    // });

    setIsTracking(true);
    await beginTracking();
    setRunStatus("running");
    console.log("start run");
  };
  const pauseRun = async () => {
    subRef.current?.remove();
    subRef.current = null;
    setIsTracking(false);
    setRunStatus("paused");
    console.log("pause run");
  };
  const resumeRun = async () => {
    await beginTracking();
    setRunStatus("running");
    setIsTracking(true);
    console.log("resume run");
  };
  const stopRun = async () => {
    subRef.current?.remove();
    subRef.current = null;
    setIsTracking(false);
    setRunStatus("idle");
    console.log("stop run");
  };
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
