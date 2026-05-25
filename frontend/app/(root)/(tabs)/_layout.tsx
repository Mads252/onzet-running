import { router, usePathname } from "expo-router";
import { Tabs, TabList, TabTrigger, TabSlot } from "expo-router/ui";

import { Pressable } from "react-native";

import TabsContainer from "@/components/tabs/TabsContainer";
export default function TabsLayout() {
  const pathname = usePathname();
  const profileFocused = pathname === "/profile";
  const homeFocused = pathname === "/";
  const runFocused = pathname === "/run";
  return (
    <Tabs className=" bg-primary-950 h-full">
      <TabSlot />

      <TabList
        style={{
          flexDirection: "row",
          backgroundColor: "#191919",
          borderRadius: 200,
          marginHorizontal: 20,
          marginBottom: 20,
          height: 78,
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <TabTrigger name="home" href="/">
          <TabsContainer
            pathname={homeFocused}
            iconName="home-outline"
            tabText="Home"
          />
        </TabTrigger>

        <Pressable onPress={() => router.push("/run")}>
          <TabsContainer
            pathname={runFocused}
            iconName="walk-outline"
            tabText="Run"
          />
        </Pressable>

        <TabTrigger name="profile" href="/profile">
          <TabsContainer
            pathname={profileFocused}
            iconName="person-outline"
            tabText="Profile"
          />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
