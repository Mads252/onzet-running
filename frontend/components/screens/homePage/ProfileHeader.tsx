import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { GetuserData } from "@/fetches/userFetch";
interface UserData {
  user: {
    user_firstName: string;
    user_username: string;
    // …other fields…
  }[];
}

const ProfileHeader = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const blurhash =
    "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

  useEffect(() => {
    // immediately-invoked async helper
    (async () => {
      try {
        const data = await GetuserData(); // now data has type UserData
        setUserData(data);
        console.log("MAKE IT SIMPLE:", data.user[0].user_username);
      } catch (err) {
        console.error("Session check failed", err);
      }
    })();
  }, []);
  return (
    <View className="justify-between items-center flex-row px-8 py-4 ">
      <View>
        <Text className="font-Inter text-lg text-primary-400">
          Hi, {userData?.user[0].user_firstName || "Guest"}
        </Text>
        <Text className="font-InterSemiBold text-lg text-primary-50">
          Start runing now!
        </Text>
      </View>
      <View className="w-12 h-12  rounded-full overflow-hidden">
        <Image
          style={styles.image}
          source={require("../../../assets/images/Placeholder.png")}
          placeholder={blurhash}
          contentFit="cover"
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  image: {
    flex: 1,
    width: "100%",
    height: 200,
  },
});
export default ProfileHeader;
