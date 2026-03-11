import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";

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

export function useRecordRun() {
  const subRef = useRef<Location.LocationSubscription | null>(null);

  const [region, setRegion] = useState<Region | null>(null);
  const [routeCoords, setRouteCoords] = useState<Coord[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "paused">("idle");
  const [hasPermission, setHasPermission] = useState(false);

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
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }

    setupLocation();

    return () => {
      subRef.current?.remove();
      subRef.current = null;
    };
  }, []);

  async function beginTracking() {
    subRef.current?.remove();

    subRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 2000,
        distanceInterval: 3,
      },
      (pos) => {
        const { latitude, longitude } = pos.coords;

        setRouteCoords((prev) => [...prev, { latitude, longitude }]);
        setRegion((prev) => ({
          latitude,
          longitude,
          latitudeDelta: prev?.latitudeDelta ?? 0.01,
          longitudeDelta: prev?.longitudeDelta ?? 0.01,
        }));
      },
    );
  }

  async function startRun() {
    if (!hasPermission) return;

    setRouteCoords([]);
    setIsTracking(true);
    setRunStatus("running");
    await beginTracking();
  }

  async function pauseRun() {
    subRef.current?.remove();
    subRef.current = null;
    setIsTracking(false);
    setRunStatus("paused");
  }

  async function resumeRun() {
    if (!hasPermission) return;

    setIsTracking(true);
    setRunStatus("running");
    await beginTracking();
  }

  async function stopRun() {
    subRef.current?.remove();
    subRef.current = null;
    setIsTracking(false);
    setRunStatus("idle");
  }

  return {
    region,
    routeCoords,
    isTracking,
    runStatus,
    hasPermission,
    startRun,
    pauseRun,
    resumeRun,
    stopRun,
  };
}
