import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <Text style={{ color: "white" }}>Content is in safe area.</Text>
      <Pressable className="bg-red-500 p-4 rounded mt-4" onPress={() => console.log("Pressed!")}>
        <Text style={{ color: "white" }}>Press me</Text>
      </Pressable>
    </View>
  );
}
