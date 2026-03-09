import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LiveTrackingScreen from "@/components/testMap/LiveTrackingScreen";
const Run = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View className="h-full">
        <LiveTrackingScreen />
      </View>
    </SafeAreaView>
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
