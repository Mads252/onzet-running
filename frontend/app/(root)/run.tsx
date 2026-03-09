import { View, StyleSheet, Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LiveTrackingScreen from "@/components/testMap/LiveTrackingScreen";
import { router } from "expo-router";
const Run = () => {
  return (
    <View style={styles.container}>
      <View className=" absolute top-10 left-5 right-0 z-10 p-4 flex-row ">
        <Pressable onPress={() => router.back()}>
          <Text>Close</Text>
        </Pressable>
      </View>

      <View className="h-full">
        <LiveTrackingScreen />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapWrapper: {
    flex: 1,
  },
});

export default Run;
