import { Text, View } from "react-native";
import { Image } from "expo-image";
type Props = {
  title: string;
  value: string;
  percentageChange: string;

  // isPositiveChange: boolean;
};
const icons = {
  greenArrow: require("@/assets/icons/smallGreenArrow.svg"),
  redArrow: require("@/assets/icons/smallRedArrow.svg"),
};
const IndividualPersonalStats = ({ title, value, percentageChange }: Props) => {
  return (
    <View>
      <Text className=" text-primary-50 text-xl">{title}</Text>
      <Text className=" text-primary-50 text-3xl font-InterSemiBold">
        {value}
      </Text>
      <View className=" flex flex-row items-center gap-1">
        <Image
          source={icons.greenArrow}
          placeholder={"Go Back"}
          contentFit="cover"
          style={{ width: 8, height: 11 }}
        />
        <Text className=" text-primary-400">
          <Text className=" text-green-600">{percentageChange}</Text> vs last
          week
        </Text>
      </View>
    </View>
  );
};

export default IndividualPersonalStats;
