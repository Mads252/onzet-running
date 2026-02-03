import { View } from "react-native";
import { useState } from "react";

import Input from "./Input";
import ButtonGradient from "../buttons/ButtonGradient";
const Form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = () => {
    console.log({ email, password });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={email} setInputValue={setEmail} placeholder="Enter email" inputHeader="Email" />
      <Input InputValue={password} setInputValue={setPassword} placeholder="Enter password" inputHeader="Password" />
      <ButtonGradient buttonText="Log In" handleSubmit={handleSubmit} />
    </View>
  );
};

export default Form;
