import React, { useEffect, useRef, useState } from "react";
import { Text, View, Button } from "react-native";

type Coordinate = {
  latitude: number;
  longitude: number;
};

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

const getDistanceInKm = (start: Coordinate, end: Coordinate): number => {
  const earthRadiusKm = 6371;
  const dLat = toRadians(end.latitude - start.latitude);
  const dLon = toRadians(end.longitude - start.longitude);
  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);

  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
};

const getTotalDistanceInKm = (locations: Coordinate[]): number => {
  if (locations.length < 2) return 0;

  let total = 0;
  for (let i = 1; i < locations.length; i++) {
    total += getDistanceInKm(locations[i - 1], locations[i]);
  }
  return total;
};

const getPaceInMinPerKm = (distanceKm: number, elapsedSeconds: number): number => {
  if (distanceKm <= 0) return 0;
  return elapsedSeconds / 60 / distanceKm;
};

const formatPace = (paceMinPerKm: number): string => {
  if (!isFinite(paceMinPerKm) || paceMinPerKm <= 0) return "--:-- /km";

  const minutes = Math.floor(paceMinPerKm);
  const seconds = Math.round((paceMinPerKm - minutes) * 60);

  if (seconds === 60) return `${minutes + 1}:00 /km`;

  return `${minutes}:${seconds.toString().padStart(2, "0")} /km`;
};

const formatElapsedTime = (elapsedSeconds: number): string => {
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

export default function RunTrackerExample() {
  const [isTracking, setIsTracking] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [locations, setLocations] = useState<Coordinate[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isTracking) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isTracking]);

  const distanceKm = getTotalDistanceInKm(locations);
  const pace = getPaceInMinPerKm(distanceKm, elapsedSeconds);

  const addFakeLocation = () => {
    setLocations((prev) => [
      ...prev,
      {
        latitude: 55.6761 + Math.random() * 0.001,
        longitude: 12.5683 + Math.random() * 0.001,
      },
    ]);
  };

  const resetRun = () => {
    setIsTracking(false);
    setElapsedSeconds(0);
    setLocations([]);
  };

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text>Tracking: {isTracking ? "Yes" : "No"}</Text>
      <Text>Time: {formatElapsedTime(elapsedSeconds)}</Text>
      <Text>Distance: {distanceKm.toFixed(2)} km</Text>
      <Text>Pace: {formatPace(pace)}</Text>

      <Button title={isTracking ? "Pause Run" : "Start Run"} onPress={() => setIsTracking((prev) => !prev)} />

      <Button title="Add Fake GPS Point" onPress={addFakeLocation} />
      <Button title="Reset Run" onPress={resetRun} />
    </View>
  );
}
