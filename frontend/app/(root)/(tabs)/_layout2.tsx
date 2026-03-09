// import { Link, router } from "@/.expo/types/router";
// import { NativeTabs, Icon, Label, Badge } from "expo-router/unstable-native-tabs";
// import { DynamicColorIOS } from "react-native";
import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function Navigation() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#ff6e40",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#191919",
          borderRadius: 20,
          paddingBottom: 0,
          overflow: "hidden",
          marginHorizontal: 20,
          marginBottom: 20,
          height: 78,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ headerShown: false, title: "Home", tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} /> }} />
      <Tabs.Screen name="run" options={{ headerShown: false, title: "Run", tabBarIcon: ({ color }) => <FontAwesome size={28} name="map" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ headerShown: false, title: "Profile", tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} /> }} />
    </Tabs>

    // <NativeTabs
    //   labelStyle={{
    //     // For the text color
    //     color: DynamicColorIOS({
    //       dark: "white",
    //       light: "black",
    //     }),
    //   }}
    //   // For the selected icon color
    //   tintColor={DynamicColorIOS({
    //     dark: "white",
    //     light: "black",
    //   })}
    // >
    //   <NativeTabs.Trigger name="index">
    //     <Label>Home</Label>
    //     <Icon sf="house.fill" />
    //   </NativeTabs.Trigger>

    //   <NativeTabs.Trigger name="run">
    //     <Icon sf="figure.run" />
    //     <Label>Run</Label>
    //   </NativeTabs.Trigger>

    //   <NativeTabs.Trigger name="profile">
    //     <Icon sf="person.crop.circle" />
    //     <Label>Profile</Label>
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="test">
    //     <Icon sf="0.square" />
    //     <Label>Test</Label>
    //     <Badge>+3</Badge>
    //   </NativeTabs.Trigger>
    // </NativeTabs>
  );
}
