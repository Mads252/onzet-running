import { Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView from "react-native-maps";
import TestSecure from "@/components/TestSecure";
import { fetchProtected } from "@/components/TestFetch";
const handleSubmit = async () => {
  try {
    console.log("Fetching protected resource...");
    await fetchProtected();
  } catch (error) {
    console.error("Protected fetch failed", error);
  }
};
const index = () => {
  return (
    <SafeAreaView>
      {/* <Text className="font-BebasNeue text-4xl">Welcome to the Home Screen</Text>
      <Text className="font-Inter text-base">This is a sample application using Expo Router.</Text>
      <Text className="font-InterItalic text-base">This is a sample application using Expo Router.</Text> */}
      <TestSecure />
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
