import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";

const ProfileInformation = () => {
  return (
    <View className=" flex flex-row gap-4 px-8 py-4">
      <View className="w-20 h-20  rounded-full overflow-hidden">
        <Image style={styles.image} source={require("@/assets/images/personPlaceholder.jpg")} />
      </View>
      <View className=" flex gap-1">
        <Text className=" text-primary-50 font-Inter text-xl">Cantus Dé Nemas</Text>
        <Text className=" text-primary-500 font-Inter">143 friends</Text>
        <View className=" flex flex-row gap-2">
          <Text className=" text-primary-500 font-Inter">Cantus433</Text>
          <Image style={{ width: 15, height: 15 }} source={require("@/assets/icons/copyIcon.svg")} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  image: {
    flex: 1,
    width: "100%",
    height: 200,
  },
});
export default ProfileInformation;
