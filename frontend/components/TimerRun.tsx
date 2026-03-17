import { View, Text } from "react-native";
import { formatElapsedTime } from "@/hooks/trackingNumber";
import { useEffect, useRef } from "react";
type CounterMeasurements = {
  isTracking: boolean;
  setElapsedSeconds: React.Dispatch<React.SetStateAction<number>>;
  elapsedSeconds: number;
};
const TimerRun = ({ isTracking, setElapsedSeconds, elapsedSeconds }: CounterMeasurements) => {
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
    <View className="z-10 p-4 flex-row bg-amber-500 rounded-lg">
      <Text>{formatElapsedTime(elapsedSeconds)}</Text>
    </View>
  );
};

export default TimerRun;
