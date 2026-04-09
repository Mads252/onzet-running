import StatsContainer from "@/components/containers/StatsContainer";
import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import IndividualPersonalStats from "./IndividualPersonalStats";
import { GetPersonalRunStats } from "@/fetches/personRunStats";

const PersonalStats = () => {
  const [personalData, setPersonalData] = useState<any>(null);

  const formattedDistance = personalData?.total_distance != null ? `${Number(personalData.total_distance).toFixed(2)} km` : "0.00 km";

  const formattedTime = personalData?.total_time != null ? `${Number(personalData.total_time).toFixed(0)} min` : "0 min";

  const formattedPace = personalData?.average_pace != null ? `${Number(personalData.average_pace).toFixed(2)} km/t` : "0.00 km/t";

  useEffect(() => {
    // immediately-invoked async helper
    (async () => {
      try {
        const data = await GetPersonalRunStats(); // now data has type UserData
        setPersonalData(data ?? null);
        console.log("Personal stats data:", data);
      } catch (err) {
        console.error("Session check failed", err);
      }
    })();
  }, []);
  if (!personalData) {
    return <Text className=" text-purple-50">Loading...</Text>;
  }
  return (
    <StatsContainer routerLink={"/runRankFullScreen"} containerTitle={"Performance"} iconName={"medalColor"}>
      <View className=" flex-row flex-wrap gap-8 justify-between">
        <IndividualPersonalStats title="Distance" value={formattedDistance} percentageChange="2,4%" />
        <IndividualPersonalStats title="Time Spent" value={formattedTime} percentageChange="8,7%" />
        <IndividualPersonalStats title="Average Pace" value={formattedPace} percentageChange="8,7%" />
      </View>
    </StatsContainer>
  );
};

export default PersonalStats;
