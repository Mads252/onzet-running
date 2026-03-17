import { View, Text } from "react-native";
import { formatElapsedTime } from "@/hooks/trackingNumber";
import { useEffect, useState, useRef } from "react";
type CounterMeasurements = {
  isTracking: boolean;
};
const TimerRun = ({ isTracking }: CounterMeasurements) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    console.log("what is Tracking", isTracking);
    if (isTracking) {
      console.log("True");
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
