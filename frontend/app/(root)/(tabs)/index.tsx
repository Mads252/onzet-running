import { SafeAreaView } from "react-native-safe-area-context";
import ProfileHeader from "@/components/screens/homePage/ProfileHeader";
import TestMap from "@/components/testMap/TestMap";
import MapView from "react-native-maps/lib/MapView";
import { Text, StyleSheet, View } from "react-native";

const Index = () => {
  return (
    <SafeAreaView>
      <ProfileHeader />
      <View className=" h-full">
        <TestMap />
      </View>

      {/* <Text className="font-BebasNeue text-4xl">Welcome to the Home Screen</Text>
      <Text className="font-Inter text-base">This is a sample application using Expo Router.</Text>
      <Text className="font-InterItalic text-base">This is a sample application using Expo Router.</Text> */}

      {/* <Text className="font-BebasNeue text-4xl text-center mt-10">{userData?.user?.user_firstName || "Guest"}</Text> */}

      {/* <Pressable
        className="p-4  rounded-[8px] overflow-hidden bg-black mt-20"
        onPress={() => {
          handleSubmitMe();
        }}
      >
        
        <Text className="text-primary-50 text-center font-InterSemiBold">Press mes´</Text>
      </Pressable> */}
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

export default Index;
