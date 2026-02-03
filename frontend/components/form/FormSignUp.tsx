import { View } from "react-native";
import { useState } from "react";
import Input from "./Input";
import ButtonGradient from "../buttons/ButtonGradient";
const Form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleSubmit = () => {
    console.log({ email, password, firstName, lastName });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={email} setInputValue={setEmail} placeholder="Enter email" inputHeader="Email" />
      <Input InputValue={password} setInputValue={setPassword} placeholder="Enter password" inputHeader="Password" />
      <Input InputValue={firstName} setInputValue={setFirstName} placeholder="Enter first name" inputHeader="First Name" />
      <Input InputValue={lastName} setInputValue={setLastName} placeholder="Enter last name" inputHeader="Last Name" />
      <ButtonGradient buttonText="Sign Up" handleSubmit={handleSubmit} />
    </View>
  );
};

export default Form;
