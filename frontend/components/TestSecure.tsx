import { useState } from "react";
import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import * as SecureStore from "expo-secure-store";

type Props = {
  key: string;
  value: string;
};
async function save({ key, value }: Props) {
  await SecureStore.setItemAsync(key, value);
}

async function getValueFor(key: Props["key"]) {
  let result = await SecureStore.getItemAsync(key);
  if (result) {
    console.log("🔐 Here's your value 🔐 \n" + result);
  } else {
    console.log("No values stored under that key.");
  }
}

export default function App() {
  const [key, onChangeKey] = useState("token");
  const [value, onChangeValue] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc3MjE5NzgyMCwiZXhwIjoxNzcyMTk4NzIwfQ.cdApNsem3GyCswy4ZGiX-bPFrDjAcq5KOEuOKGf0Xts");

  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>Save an item, and grab it later!</Text>
      <TextInput style={styles.textInput} clearTextOnFocus onChangeText={(text) => onChangeKey(text)} value={key} />
      <TextInput style={styles.textInput} clearTextOnFocus onChangeText={(text) => onChangeValue(text)} value={value} />

      <Pressable
        className="p-8 bg-red-400"
        onPress={() => {
          save({ key, value } as Props);
          onChangeKey("token");
          onChangeValue("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc3MjE5NzgyMCwiZXhwIjoxNzcyMTk4NzIwfQ.cdApNsem3GyCswy4ZGiX-bPFrDjAcq5KOEuOKGf0Xts");
        }}
      ></Pressable>
      <Pressable
        className="p-8 bg-green-400"
        onPress={() => {
          getValueFor("token");
        }}
      ></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingTop: 30,
    backgroundColor: "#ecf0f1",
    padding: 20,
    margin: 24,
  },
  paragraph: {
    marginTop: 34,
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  textInput: {
    height: 35,
    borderColor: "gray",
    borderWidth: 0.5,
    padding: 4,
  },
});
