import { View, Text } from "react-native";
type Props = {
  trackingNumber: string | number;
  title: string;
};
const RunCounterContainer = ({ trackingNumber, title }: Props) => {
  return (
    <View className="z-10 flex-coulumn items-center rounded-lg p-2  ">
      <Text className="font-Inter text-primary-50 text-[20px] ">
        {trackingNumber}
      </Text>
      <Text className="font-Inter text-primary-400 text-[14px] ">{title}</Text>
    </View>
  );
};

export default RunCounterContainer;
