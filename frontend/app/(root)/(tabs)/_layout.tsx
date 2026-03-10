import { router, usePathname } from "expo-router";
import { Tabs, TabList, TabTrigger, TabSlot } from "expo-router/ui";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  const pathname = usePathname();
  const profileFocused = pathname === "/profile";
  const homeFocused = pathname === "/";
  return (
    <Tabs>
      <TabSlot />

      <TabList
        style={{
          flexDirection: "row",
          backgroundColor: "#191919",
          borderRadius: 20,
          marginHorizontal: 20,
          marginBottom: 20,
          height: 78,
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <TabTrigger name="home" href="/">
          <View style={{ alignItems: "center" }}>
            <Ionicons name="home-outline" size={22} color={homeFocused ? "white" : "gray"} />
            <Text
              style={{
                fontSize: 12,
                color: homeFocused ? "white" : "gray",
              }}
            >
              Home
            </Text>
          </View>
        </TabTrigger>

        <Pressable onPress={() => router.push("/run")}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Ionicons name="walk-outline" size={22} color="white" />
              <Text style={{ fontSize: 12, color: "gray" }}>Run</Text>
            </View>
          </View>
        </Pressable>

        <TabTrigger name="profile" href="/profile">
          <View style={{ alignItems: "center" }}>
            <Ionicons name="person-outline" size={22} color={profileFocused ? "white" : "gray"} />
            <Text
              style={{
                fontSize: 12,
                color: profileFocused ? "white" : "gray",
              }}
            >
              Profile
            </Text>
          </View>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
