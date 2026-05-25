import { View, Text } from "react-native";
import IndividualFriendStats from "@/components/screens/homePage/friendsStatsFolder/IndividualFriendStatsCard";
import { useEffect, useState } from "react";
import { GetFriedsRunStats } from "@/fetches/friedsRunStats";
import StatsContainer from "@/components/containers/StatsContainer";
// GetFriedsRunStats
const FriendsStats = () => {
  const [friendsData, setFriendsData] = useState<any>(null);

  useEffect(() => {
    // immediately-invoked async helper
    (async () => {
      try {
        const data = await GetFriedsRunStats(); // now data has type UserData
        setFriendsData(data);
      } catch (err) {
        console.error("Session check failed", err);
      }
    })();
  }, []);

  const sortedFriends =
    friendsData?.getFriendsStats?.length > 0
      ? [...friendsData.getFriendsStats] // ensure array copy
          .sort((a: any, b: any) => {
            const distA = parseFloat(a.total_distance ?? "0");
            const distB = parseFloat(b.total_distance ?? "0");
            return distB - distA;
          })
          .slice(0, 3) // 👈 limit to top 3
      : [];

  return (
    <StatsContainer
      routerLink={"/runRankFullScreen"}
      containerTitle={"Weekly Run Rank"}
      iconName={"crownColor"}
    >
      <View className="flex gap-4">
        {sortedFriends.length > 0 ? (
          sortedFriends?.map((friend: any, i: number) => (
            <IndividualFriendStats key={i} index={i} friend={friend} />
          ))
        ) : (
          <Text>No friends data available</Text>
        )}
      </View>
    </StatsContainer>
  );
};

export default FriendsStats;
