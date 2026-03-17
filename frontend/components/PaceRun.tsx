import { View, Text } from "react-native";
import { getPaceInMinPerKm, formatPace } from "@/hooks/trackingNumber";
type PaceRunProps = {
  totalRunDistance: number;
  elapsedSeconds: number;
};
const PaceRun = ({ totalRunDistance, elapsedSeconds }: PaceRunProps) => {
  const pace = getPaceInMinPerKm(totalRunDistance, elapsedSeconds);

  return (
    <View className="z-10 p-4 flex-row bg-amber-500 rounded-lg">
      <Text>{formatPace(pace)}</Text>
    </View>
  );
};

export default PaceRun;
