import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
type TabsContainerProps = {
  pathname: boolean;
  iconName: keyof typeof Ionicons.glyphMap;
  tabText: string;
};
const TabsContainer = ({ pathname, iconName, tabText }: TabsContainerProps) => {
  return (
    <View style={{ alignItems: "center" }}>
      <Ionicons name={iconName} size={22} color={pathname ? "white" : "gray"} />
      <Text
        style={{
          fontSize: 12,
          color: pathname ? "white" : "gray",
        }}
      >
        {tabText}
      </Text>
    </View>
  );
};

export default TabsContainer;
