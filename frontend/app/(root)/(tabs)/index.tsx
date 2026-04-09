import { SafeAreaView } from "react-native-safe-area-context";
import ProfileHeader from "@/components/screens/homePage/ProfileHeader";
import FriendsStats from "@/components/screens/homePage/FriendsStats";
import PersonalStats from "@/components/screens/homePage/PersonalStats";

const Index = () => {
  return (
    <SafeAreaView>
      <ProfileHeader />
      <PersonalStats />
      <FriendsStats />
    </SafeAreaView>
  );
};

export default Index;
