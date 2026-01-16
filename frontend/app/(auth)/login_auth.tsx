// import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
// import { useState } from "react";

// export default function LoginForm() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = () => {
//     console.log({ email, password });
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Email</Text>
//       <TextInput value={email} onChangeText={setEmail} placeholder="Enter email" keyboardType="email-address" autoCapitalize="none" style={styles.input} />

//       <Text style={styles.label}>Password</Text>
//       <TextInput value={password} onChangeText={setPassword} placeholder="Enter password" secureTextEntry style={styles.input} />

//       <Pressable style={styles.button} onPress={handleSubmit}>
//         <Text style={styles.buttonText}>Log in</Text>
//       </Pressable>
//     </View>
//   );
// }
