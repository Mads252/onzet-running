import * as Location from "expo-location";
import { useRef, useState, useEffect } from "react";

// Might be how we make this code looks better but need to figure out how
// to do it
const RecordRun = () => {
  const subRef = useRef<Location.LocationSubscription | null>(null);
  const [region, setRegion] = useState<any>(null);
  const [routeCoords, setRouteCoords] = useState<any[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "paused">("idle");

  const beginTracking = async () => {
    subRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Highest,
        timeInterval: 3000,
        distanceInterval: 5,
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
  const startRun = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    const loc = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = loc.coords;

    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });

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
  return {
    region,
    routeCoords,
    isTracking,
    runStatus,
    startRun,
    pauseRun,
    resumeRun,
    stopRun,
  };
};
export default RecordRun;
