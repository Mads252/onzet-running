import TestMap from "@/components/testMap/TestMap";
import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TestMap2 from "@/components/testMap/TestMap2";
const Run = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View className="h-full">
        <TestMap2 />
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
