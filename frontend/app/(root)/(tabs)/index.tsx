import { Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView from "react-native-maps";
import { GetuserData } from "@/fetches/userFetch";
import { SessionChecker } from "@/fetches/session/SessionChecker";
import { useEffect, useState } from "react";

// const handleSubmit = async () => {
//   try {
//     const userId = await SessionChecker();

//     // const userData = await GetuserData();
//   } catch (error) {
//     console.error("Session check failed", error);
//   }
// };
// const handleSubmitMe = async () => {
//   try {
//     const userData = await GetuserData();
//     console.log("User data in handleSubmitMe:", userData);
//     console.log("User data in handleSubmitMe:", userData.user[0].user_firstName);
//     const userDataSimple = userData.user[0];
//     console.log("MAKE IT SIMPLE:", userDataSimple.user_username);
//   } catch (error) {
//     console.error("Session check failed", error);
//   }
// };
interface UserData {
  user: {
    user_firstName: string;
    user_username: string;
    // …other fields…
  }[];
}

const Index = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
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
  // const userData = GetuserData();
  // const userDataSimple = userData.user[0];
  // console.log("MAKE IT SIMPLE:", userDataSimple.user_username);
  return (
    <SafeAreaView>
      {/* <Text className="font-BebasNeue text-4xl">Welcome to the Home Screen</Text>
      <Text className="font-Inter text-base">This is a sample application using Expo Router.</Text>
      <Text className="font-InterItalic text-base">This is a sample application using Expo Router.</Text> */}

      {/* <MapView style={styles.map} /> */}
      {/* <Text className="font-BebasNeue text-4xl text-center mt-10">{userData?.user?.user_firstName || "Guest"}</Text> */}
      {userData && <Text className="font-BebasNeue text-4xl text-center mt-10">{userData.user[0].user_firstName}</Text>}
      {/* <Pressable
        className="p-4  rounded-[8px] overflow-hidden bg-black mt-20"
        onPress={() => {
          handleSubmitMe();
        }}
      >
        <Text className="text-primary-50 text-center font-InterSemiBold">Press mes´</Text>
      </Pressable> */}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
export default Index;
