import RunCounterContainer from "@/components/runCounter/RunCounterContainer";
type DistanceRunProps = {
  totalRunDistance: number;
};

const DistanceRun = ({ totalRunDistance }: DistanceRunProps) => {
  return (
    <RunCounterContainer
      trackingNumber={totalRunDistance.toFixed(2)}
      title={"Distance (km)"}
    />
  );
};

export default DistanceRun;
