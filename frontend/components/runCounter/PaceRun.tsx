import { getPaceInMinPerKm, formatPace } from "@/hooks/useRunMetrics";
import RunCounterContainer from "@/components/runCounter/RunCounterContainer";
import { useEffect } from "react";
type PaceRunProps = {
  totalRunDistance: number;
  elapsedSeconds: number;
  setPaceTime: any;
};
const PaceRun = ({
  totalRunDistance,
  elapsedSeconds,
  setPaceTime,
}: PaceRunProps) => {
  const pace = getPaceInMinPerKm(totalRunDistance, elapsedSeconds);
  useEffect(() => {
    const paceInSecounds = Math.round(pace * 60);
    setPaceTime(paceInSecounds);
  }, [elapsedSeconds, totalRunDistance]);
  return (
    <RunCounterContainer
      trackingNumber={formatPace(pace)}
      title={"Avg. pace (/km)"}
    />
  );
};

export default PaceRun;
