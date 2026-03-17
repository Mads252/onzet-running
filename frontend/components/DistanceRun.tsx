import { View, Text } from "react-native";

type DistanceRunProps = {
  totalRunDistance: number;
};

const DistanceRun = ({ totalRunDistance }: DistanceRunProps) => {
  return (
    <View className="z-10 flex-row rounded-lg bg-amber-500 p-4">
      <Text>{totalRunDistance.toFixed(2)} km</Text>
    </View>
  );
};

export default DistanceRun;
