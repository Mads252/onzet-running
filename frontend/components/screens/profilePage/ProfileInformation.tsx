import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import * as Clipboard from "expo-clipboard";
import { useState, useEffect } from "react";
import { PersonalInformation } from "@/fetches/profile/PersonalInformation";

type UserData = {
  user_username: string;
  user_firstname: string;
  user_lastname: string;
};
const ProfileInformation = () => {
  const [copiedUsername, setCopiedUsername] = useState("");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [friendCount, setFriendCount] = useState(0);
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(userData?.user_username || "");
    fetchCopiedText();
  };

  const fetchCopiedText = async () => {
    const username = await Clipboard.getStringAsync();
    setCopiedUsername(username);
  };
  useEffect(() => {
    // immediately-invoked async helper
    (async () => {
      try {
        const data = await PersonalInformation();
        console.log("Data check, is user there###", data); // now data has type UserData
        setUserData(data?.userData);
        setFriendCount(data?.friendCount || 0);
      } catch (err) {
        console.error("Session check failed", err);
      }
    })();
  }, []);

  return (
    <View className=" flex flex-row gap-4 px-8 py-4">
      <View className="w-20 h-20  rounded-full overflow-hidden">
        <Image
          style={styles.image}
          source={require("@/assets/images/Placeholder.png")}
        />
      </View>
      <View className=" flex gap-1">
        <Text className=" text-primary-50 font-Inter text-xl">
          {userData?.user_firstname} {userData?.user_lastname}
        </Text>
        {friendCount > 0 ? (
          <Text className=" text-primary-500 font-Inter">
            {friendCount} friends
          </Text>
        ) : (
          <Text className=" text-primary-500 font-Inter">No friends yet</Text>
        )}

        <View className=" flex flex-row gap-2">
          <Pressable
            onPress={copyToClipboard}
            className=" flex flex-row gap-1 items-center"
          >
            <Text className=" text-primary-500 font-Inter">
              {userData?.user_username}
            </Text>
            {copiedUsername !== "" ? (
              <Image
                style={{ width: 15, height: 15 }}
                source={require("@/assets/icons/copyIconCheckGrey.svg")}
              />
            ) : (
              <Image
                style={{ width: 15, height: 15 }}
                source={require("@/assets/icons/copyIcon.svg")}
              />
            )}
          </Pressable>
        </View>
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
export default ProfileInformation;
