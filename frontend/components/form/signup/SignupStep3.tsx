import { View } from "react-native";
import { useState } from "react";
import Input from "../Input";
import ButtonGradient from "../../buttons/ButtonGradient";
type SignupStep3Props = {
  setStep: (step: number) => void;
  step: number;
};
const SignupStep3 = ({ setStep, step }: SignupStep3Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const handleSubmit = () => {
    console.log({ email, password, repeatPassword });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={email} setInputValue={setEmail} placeholder="Enter email" inputHeader="Email" />
      <Input InputValue={password} setInputValue={setPassword} placeholder="Enter password" inputHeader="Password" />
      <Input InputValue={repeatPassword} setInputValue={setRepeatPassword} placeholder="Repeat password" inputHeader="Password" />
      <ButtonGradient buttonText="Sign Up" handleSubmit={handleSubmit} setStep={setStep} step={step} />
    </View>
  );
};

export default SignupStep3;
