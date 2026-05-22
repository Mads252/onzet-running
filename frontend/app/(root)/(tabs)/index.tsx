import { SafeAreaView } from "react-native-safe-area-context";
import ProfileHeader from "@/components/screens/homePage/ProfileHeader";
import FriendsStats from "@/components/screens/homePage/friendsStatsFolder/FriendsStats";
import PersonalStats from "@/components/screens/homePage/personalStatsFolder/PersonalStats";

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
