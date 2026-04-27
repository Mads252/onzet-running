import { View, StyleSheet, Text } from "react-native";
import { Image } from "expo-image";
const ProfilePic = () => {
  return (
    <View className=" flex flex-col items-center gap-4 mt-10">
      <View className="w-32 h-32  rounded-full overflow-hidden">
        <Image transition={1000} style={styles.image} source={require("@/assets/images/personPlaceholder.jpg")} />
      </View>
      <Text className="text-white text-center">Change Profile Picture</Text>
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

export default ProfilePic;
