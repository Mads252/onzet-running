import { SafeAreaView } from "react-native-safe-area-context";
import ProfileHeader from "@/components/screens/homePage/ProfileHeader";
import FriendsStats from "@/components/screens/homePage/FriendsStats";

const Index = () => {
  return (
    <SafeAreaView>
      <ProfileHeader />
      <FriendsStats />
    </SafeAreaView>
  );
};

export default Index;
