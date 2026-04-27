import { View, StyleSheet, Text, Alert, Pressable } from "react-native";
import { useState } from "react";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
const ProfilePic = () => {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Permission to access the media library is required.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View className=" flex flex-col items-center gap-4 mt-10">
      <Pressable onPress={pickImage}>
        <View className="w-32 h-32  rounded-full overflow-hidden">
          {image ? <Image transition={1000} style={styles.image} source={{ uri: image }} /> : <Image transition={1000} style={styles.image} source={require("@/assets/images/Placeholder.png")} />}
        </View>
      </Pressable>
      <Text className="text-white text-center">Change Profile Picture</Text>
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

export default ProfilePic;
