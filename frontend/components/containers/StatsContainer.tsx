import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { router, Href } from "expo-router";

type Props = {
  children?: React.ReactNode;
  routerLink: Href;
  containerTitle: string;
  iconName: keyof typeof icons;
};
const icons = {
  challenges_hover: require("@/assets/icons/challenges_hover.svg"),
  thiccArrow: require("@/assets/icons/thiccArrow.svg"),
  crownColor: require("@/assets/icons/crownColor.svg"),
  medalColor: require("@/assets/icons/medalColor.svg"),
};
const StatsContainer = ({
  children,
  routerLink,
  containerTitle,
  iconName,
}: Props) => {
  return (
    <View className="justify-between flex-col px-8 py-6">
      <View className=" flex flex-row justify-between items-center mb-1">
        <View className=" flex flex-row gap-4 ">
          <Image style={{ width: 25, height: 25 }} source={icons[iconName]} />
          <Text className="mb-4 text-lg font-InterSemiBold text-primary-50">
            {containerTitle}
          </Text>
        </View>
        <Pressable onPress={() => router.push(routerLink)}>
          <Image style={{ width: 25, height: 25 }} source={icons.thiccArrow} />
        </Pressable>
      </View>
      <View>{children}</View>
    </View>
  );
};

export default StatsContainer;
