import StatsContainer from "@/components/containers/StatsContainer";
import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import IndividualPersonalStats from "./IndividualPersonalStats";
import { GetPersonalRunStats } from "@/fetches/personRunStats";

const PersonalStats = () => {
  const [personalData, setPersonalData] = useState<any>(null);

  const formattedDistance =
    personalData?.total_distance != null
      ? `${Number(personalData.total_distance).toFixed(2)} km`
      : "0.00 km";

  // const formattedTime = personalData?.total_time != null ? `${Number(personalData.total_time).toFixed(0)} min` : "0 min";
  const formatTime = (totalSeconds: number) => {
    if (!totalSeconds || totalSeconds <= 0) return "0:00";

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };
  const formattedTime =
    personalData?.total_time != null
      ? formatTime(personalData.total_time)
      : "0:00";
  // const formattedPace = personalData?.average_pace != null ? `${Number(personalData.average_pace).toFixed(2)} km/t` : "0.00 km/t";
  const formatPace = (paceSeconds: number) => {
    if (!paceSeconds || paceSeconds <= 0) return "0:00 min/km";

    const min = Math.floor(paceSeconds / 60);
    const sec = Math.round(paceSeconds % 60);

    return `${min}:${sec.toString().padStart(2, "0")} min/km`;
  };
  const formattedPace =
    personalData?.average_pace != null
      ? formatPace(personalData.average_pace)
      : "0:00 min/km";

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
    <StatsContainer
      routerLink={"/runRankFullScreen"}
      containerTitle={"Performance"}
      iconName={"medalColor"}
    >
      <View className=" flex-row flex-wrap gap-8 justify-between">
        <IndividualPersonalStats
          title="Distance"
          value={formattedDistance}
          percentageChange="2,4%"
        />
        <IndividualPersonalStats
          title="Time"
          value={formattedTime}
          percentageChange="8,7%"
        />
        <IndividualPersonalStats
          title="Pace"
          value={formattedPace}
          percentageChange="8,7%"
        />
      </View>
    </StatsContainer>
  );
};

export default PersonalStats;
