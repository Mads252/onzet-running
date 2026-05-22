import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ReactNode } from "react";
type ScrollLayoutProps = {
  children: ReactNode;
};
const ScrollLayout = ({ children }: ScrollLayoutProps) => {
  return (
    <SafeAreaView className="flex-1 bg-primary-950">
      <ScrollView className="flex-1">{children}</ScrollView>
    </SafeAreaView>
  );
};

export default ScrollLayout;
