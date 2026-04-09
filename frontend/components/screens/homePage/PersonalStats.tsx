import StatsContainer from "@/components/containers/StatsContainer";
import { Text, View } from "react-native";
import { Image } from "expo-image";
const PersonalStats = () => {
  return (
    <StatsContainer routerLink={"/runRankFullScreen"} containerTitle={"Performance"} iconName={"medalColor"}>
      <View className=" flex-row flex-wrap gap-8 justify-between">
        <View>
          <Text className=" text-primary-50 text-xl">Distance</Text>
          <Text className=" text-primary-50 text-3xl font-InterSemiBold">43,28 km</Text>
          <View className=" flex flex-row items-center gap-1">
            <Image source={require("@/assets/icons/smallGreenArrow.svg")} placeholder={"Go Back"} contentFit="cover" style={{ width: 8, height: 11 }} />
            <Text className=" text-primary-400">
              <Text className=" text-green-600">2,4%</Text> vs last week
            </Text>
          </View>
        </View>
        <View>
          <Text className=" text-primary-50 text-xl">Time Spent</Text>
          <Text className=" text-primary-50 text-3xl font-InterSemiBold">350 min</Text>
          <View className=" flex flex-row items-center gap-1">
            <Image source={require("@/assets/icons/smallGreenArrow.svg")} placeholder={"Go Back"} contentFit="cover" style={{ width: 8, height: 11 }} />
            <Text className=" text-primary-400">
              <Text className=" text-green-600">8,7%</Text> vs last week
            </Text>
          </View>
        </View>
        <View>
          <Text className=" text-primary-50 text-xl">Average Pace</Text>
          <Text className=" text-primary-50 text-3xl font-InterSemiBold">6:30 km/t</Text>
          <View className=" flex flex-row items-center gap-1">
            <Image source={require("@/assets/icons/smallRedArrow.svg")} placeholder={"Go Back"} contentFit="cover" style={{ width: 8, height: 11 }} />
            <Text className=" text-primary-400">
              <Text className=" text-red-600">8,7%</Text> vs last week
            </Text>
          </View>
        </View>
      </View>
    </StatsContainer>
  );
};

export default PersonalStats;
