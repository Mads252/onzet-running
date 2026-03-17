import { View } from "react-native";
import DistanceRun from "./DistanceRun";
import TimerRun from "./TimerRun";
import PaceRun from "./PaceRun";
import { getTotalDistanceInKm } from "@/hooks/trackingNumber";
import { useState } from "react";
type Coordinate = {
  latitude: number;
  longitude: number;
};

type DistanceRunProps = {
  routeSegments: Coordinate[][];
  isTracking: boolean;
};
const AllTackersInOne = ({ routeSegments, isTracking }: DistanceRunProps) => {
  const totalRunDistance = getTotalDistanceInKm(routeSegments);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  return (
    <View className=" flex flex-row gap-2">
      <DistanceRun totalRunDistance={totalRunDistance} />
      <TimerRun isTracking={isTracking} setElapsedSeconds={setElapsedSeconds} elapsedSeconds={elapsedSeconds} />
      <PaceRun totalRunDistance={totalRunDistance} elapsedSeconds={elapsedSeconds} />
    </View>
  );
};

export default AllTackersInOne;
