import { getPaceInMinPerKm, formatPace } from "@/hooks/useRunMetrics";
import RunCounterContainer from "@/components/runCounter/RunCounterContainer";
type PaceRunProps = {
  totalRunDistance: number;
  elapsedSeconds: number;
};
const PaceRun = ({ totalRunDistance, elapsedSeconds }: PaceRunProps) => {
  const pace = getPaceInMinPerKm(totalRunDistance, elapsedSeconds);

  return <RunCounterContainer trackingNumber={formatPace(pace)} title={"Avg. pace (/km)"} />;
};

export default PaceRun;
