import { formatElapsedTime } from "@/hooks/useRunMetrics";
import { useEffect, useRef } from "react";
import RunCounterContainer from "@/components/runCounter/RunCounterContainer";
type CounterMeasurements = {
  isTracking: boolean;
  setElapsedSeconds: React.Dispatch<React.SetStateAction<number>>;
  elapsedSeconds: number;
};
const TimerRun = ({
  isTracking,
  setElapsedSeconds,
  elapsedSeconds,
}: CounterMeasurements) => {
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
  return (
    <RunCounterContainer
      trackingNumber={formatElapsedTime(elapsedSeconds)}
      title={"Time"}
    />
  );
};

export default TimerRun;
