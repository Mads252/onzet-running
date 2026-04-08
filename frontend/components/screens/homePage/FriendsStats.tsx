import { View, Text, Pressable } from "react-native";
import IndividualFriendStats from "./IndividualFriendStatsCard";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { GetFriedsRunStats } from "@/fetches/friedsRunStats";
import { Image } from "expo-image";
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
    <View className="justify-between flex-col px-8 py-4">
      <View className=" flex flex-row justify-between items-center mb-2">
        <View className=" flex flex-row gap-4 ">
          <Image style={{ width: 25, height: 25 }} source={require("@/assets/icons/challenges_hover.svg")} />
          <Text className="mb-4 text-lg font-InterSemiBold text-primary-50">Weekly Run Rank</Text>
        </View>
        <Pressable onPress={() => router.push("/runRankFullScreen")}>
          <Image style={{ width: 25, height: 25 }} source={require("@/assets/icons/thiccArrow.svg")} />
        </Pressable>
      </View>

      <View className="flex gap-4">{sortedFriends.length > 0 ? sortedFriends?.map((friend: any, i: number) => <IndividualFriendStats key={i} index={i} friend={friend} />) : <Text>No friends data available</Text>}</View>
    </View>
  );
};

export default FriendsStats;
