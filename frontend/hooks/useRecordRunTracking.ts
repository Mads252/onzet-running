import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import { getDistanceInMeters } from "@/hooks/useRunMetrics";

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type Coord = {
  latitude: number;
  longitude: number;
};

type BreakPeriod = {
  startTime: number;
  endTime: number | null;
  startCoord: Coord | null;
  endCoord: Coord | null;
};

export function useRecordRun() {
  const subRef = useRef<Location.LocationSubscription | null>(null);
  // --------------New Route tracker -------------------
  // Tracking only aktive run state
  const [routeSegments, setRouteSegments] = useState<Coord[][]>([]);
  // Tracking whole run session including breaks
  const [sessionPath, setSessionPath] = useState<Coord[]>([]);
  // Tracking only breaks
  // Breaks working fine might have to enhance it for location
  const [breaks, setBreaks] = useState<BreakPeriod[]>([]);
  // --------------------------------

  const [region, setRegion] = useState<Region | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "paused">(
    "idle"
  );
  const runStatusRef = useRef<"idle" | "running" | "paused">("idle");
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    runStatusRef.current = runStatus;
  }, [runStatus]);

  useEffect(() => {
    async function setupLocation() {
      const { status } = await Location.getForegroundPermissionsAsync();

      if (status !== "granted") {
        const permission = await Location.requestForegroundPermissionsAsync();

        if (permission.status !== "granted") {
          setHasPermission(false);
          return;
        }
      }

      setHasPermission(true);

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      setRegion({
        latitude,
        longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      });
    }

    setupLocation();

    return () => {
      subRef.current?.remove();
      subRef.current = null;
    };
  }, []);

  async function beginTracking() {
    subRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 3000,
        distanceInterval: 5,
      },
      (pos) => {
        // New latitude & longitude
        const { latitude, longitude, accuracy } = pos.coords;
        const newCoord = { latitude, longitude };
        if (typeof accuracy === "number" && accuracy > 20) {
          return;
        }
        setSessionPath((prev) => [...prev, newCoord]);
        if (runStatusRef.current === "running") {
          setRouteSegments((prev) => {
            if (prev.length === 0) {
              return [[newCoord]];
            }

            const updated = [...prev];
            const lastSegment = updated[updated.length - 1];

            // this const and all the things in this if statement is only made
            // to try reducing the glitch/jumping gps points
            // this need a update, because it´s not that great
            // and might need to handle it with a different number
            // like maybe the pace or adjust the distance
            const lastCoord = lastSegment[lastSegment.length - 1];
            if (lastCoord) {
              console.log("Call me");
              const distance = getDistanceInMeters(lastCoord, newCoord);
              if (distance < 5) {
                return prev;
              }

              if (distance > 50) {
                return prev;
              }
            }

            updated[updated.length - 1] = [...lastSegment, newCoord];

            return updated;
          });
        }

        setRegion((prev) => ({
          latitude,
          longitude,
          latitudeDelta: prev?.latitudeDelta ?? 0.02,
          longitudeDelta: prev?.longitudeDelta ?? 0.02,
        }));
      }
    );
  }

  async function startRun() {
    if (!hasPermission) return;
    setRunStatus("running");
    setIsTracking(true);
    runStatusRef.current = "running";
    if ((runStatusRef.current = "running")) {
      setRouteSegments((prev) => [...prev, []]);

      await beginTracking();
    }
  }

  async function pauseRun() {
    setIsTracking(false);
    setRunStatus("paused");
    runStatusRef.current = "paused";
    setBreaks((prev) => [
      ...prev,
      {
        startTime: Date.now(),
        endTime: null,
        startCoord: region
          ? { latitude: region.latitude, longitude: region.longitude }
          : null,
        endCoord: null,
      },
    ]);
  }

  async function resumeRun() {
    if (!hasPermission) return;

    setRunStatus("running");
    setIsTracking(true);
    runStatusRef.current = "running";

    setBreaks((prev) =>
      prev.map((breakItem, index) =>
        index === prev.length - 1 && breakItem.endTime === null
          ? {
              ...breakItem,
              endTime: Date.now(),
              endCoord: region
                ? { latitude: region.latitude, longitude: region.longitude }
                : null,
            }
          : breakItem
      )
    );
    if (runStatusRef.current === "running") {
      setRouteSegments((prev) => [...prev, []]);
      await beginTracking();
    }
  }

  async function stopRun() {
    subRef.current?.remove();
    subRef.current = null;
    runStatusRef.current = "paused";
    setIsTracking(false);
    setRunStatus("paused");
    setSessionPath([]);
    setRouteSegments([]);
  }

  return {
    region,
    isTracking,
    runStatus,
    hasPermission,
    startRun,
    pauseRun,
    resumeRun,
    stopRun,
    sessionPath,
    routeSegments,
  };
}
