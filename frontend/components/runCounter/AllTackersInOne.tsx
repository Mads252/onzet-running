import { View } from "react-native";
import DistanceRun from "@/components/runCounter/DistanceRun";
import TimerRun from "@/components/runCounter/TimerRun";
import PaceRun from "@/components/runCounter/PaceRun";
import { getTotalDistanceInKm } from "@/hooks/useRunMetrics";
import { useEffect, useState } from "react";
import { useRunResult } from "@/hooks/globalsHooks/useRunResult";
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
  const [paceTime, setPaceTime] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [endedAt, setEndedAt] = useState<number>(0);
  const { setRunData } = useRunResult();
  useEffect(() => {
    if (elapsedSeconds === 0) {
      setStartedAt(Math.floor(Date.now() / 1000));
    }
    if (isTracking === false) {
      setRunData({
        totalRunDistance,
        elapsedSeconds,
        paceTime,
        startedAt,
        endedAt,
      });
      const now = Math.floor(Date.now() / 1000);
      setEndedAt(now);
    }
  }, [isTracking]);
  return (
    <View className=" bg-extra-dark rounded-full p-6 flex flex-row gap-2 justify-center w-full">
      <DistanceRun totalRunDistance={totalRunDistance} />
      <TimerRun
        isTracking={isTracking}
        setElapsedSeconds={setElapsedSeconds}
        elapsedSeconds={elapsedSeconds}
      />
      <PaceRun
        setPaceTime={setPaceTime}
        totalRunDistance={totalRunDistance}
        elapsedSeconds={elapsedSeconds}
      />
    </View>
  );
};

export default AllTackersInOne;
