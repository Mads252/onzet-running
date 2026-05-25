import { View } from "react-native";
import { useState } from "react";
import { Login } from "../../fetches/auth/Login";
import { useRouter } from "expo-router";
import Input from "./Input";
import ButtonGradient from "../buttons/ButtonGradient";
const Form = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async () => {
    console.log({ email, password });
    try {
      await Login({ email, password });
      router.replace("/");
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <View className="flex flex-col gap-3">
      <Input
        InputValue={email}
        setInputValue={setEmail}
        placeholder="Enter email"
        inputHeader="Email"
      />
      <Input
        InputValue={password}
        setInputValue={setPassword}
        placeholder="Enter password"
        inputHeader="Password"
      />
      <ButtonGradient buttonText="Log In" handleSubmit={handleSubmit} />
    </View>
  );
};

export default Form;
