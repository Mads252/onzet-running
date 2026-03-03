import { Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView from "react-native-maps";

import { SessionChecker } from "@/fetches/session/SessionChecker";
const handleSubmit = async () => {
  try {
    console.log("Checking session...");
    const userId = await SessionChecker();
    console.log("User ID returned:", userId);
  } catch (error) {
    console.error("Session check failed", error);
  }
};
const index = () => {
  return (
    <SafeAreaView>
      {/* <Text className="font-BebasNeue text-4xl">Welcome to the Home Screen</Text>
      <Text className="font-Inter text-base">This is a sample application using Expo Router.</Text>
      <Text className="font-InterItalic text-base">This is a sample application using Expo Router.</Text> */}

      {/* <MapView style={styles.map} /> */}
      <Pressable
        className="p-4  rounded-[8px] overflow-hidden bg-black mt-20"
        onPress={() => {
          handleSubmit();
        }}
      >
        <Text className="text-primary-50 text-center font-InterSemiBold">Hello</Text>
      </Pressable>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
export default index;
