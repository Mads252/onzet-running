import { View } from "react-native";
import DistanceRun from "@/components/runCounter/DistanceRun";

import TimerRun from "@/components/runCounter/TimerRun";
import PaceRun from "@/components/runCounter/PaceRun";
import { getTotalDistanceInKm } from "@/hooks/useRunMetrics";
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
    <View className=" bg-extra-dark rounded-full p-6 flex flex-row gap-2 justify-center w-full">
      <DistanceRun totalRunDistance={totalRunDistance} />
      <TimerRun isTracking={isTracking} setElapsedSeconds={setElapsedSeconds} elapsedSeconds={elapsedSeconds} />
      <PaceRun totalRunDistance={totalRunDistance} elapsedSeconds={elapsedSeconds} />
    </View>
  );
};

export default AllTackersInOne;
