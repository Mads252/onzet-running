import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
type Probs = {
  friend: {
    user_username: string;
    total_distance: number | null;
  };
  index: number;
};
const IndividualFriendStats = ({ friend, index }: Probs) => {
  const formattedDistance =
    friend.total_distance !== null
      ? `${Number(friend.total_distance).toFixed(2)} km`
      : "0.00 km";

  const indexNumber = Number(index) + 1;
  return (
    <View className=" flex flex-row justify-between  items-center ">
      <View className=" flex flex-row justify-between gap-4 items-center">
        <Text className="text-lg font-Inter text-primary-400">
          {indexNumber + "."}
        </Text>
        <View className="w-12 h-12 rounded-full overflow-hidden">
          <Image
            style={styles.image}
            contentFit="cover"
            source={require("@/assets/images/Placeholder.png")}
          />
        </View>
        <Text className="text-lg font-Inter text-primary-50">
          {friend.user_username}
        </Text>
      </View>
      <Text className="text-lg font-Inter text-primary-400">
        {formattedDistance}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  image: {
    flex: 1,
    width: "100%",
    height: 20,
  },
});
export default IndividualFriendStats;
