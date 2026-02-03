// import { Text } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect } from "expo-router";
const Run = () => {
  return <Redirect href="/signup" />;
  // return (
  //   <SafeAreaView>
  //     <Text className="font-BebasNeue text-4xl">Run page</Text>
  //     <Text className="font-Inter text-base">This is a sample application using Expo Router.</Text>
  //     <Text className="font-InterItalic text-base">This is a sample application using Expo Router.</Text>
  //   </SafeAreaView>
  // );
};

export default Run;
