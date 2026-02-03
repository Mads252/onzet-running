import { View } from "react-native";
import { useState } from "react";
import Input from "../Input";
import ButtonGradient from "../../buttons/ButtonGradient";
type SignupStep2Props = {
  setStep: (step: number) => void;
  step: number;
};
const SignupStep2 = ({ setStep, step }: SignupStep2Props) => {
  const [birthday, setBirthday] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = () => {
    console.log({ birthday, gender });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={birthday} setInputValue={setBirthday} placeholder="Enter birthday" inputHeader="Birthday" />
      <Input InputValue={gender} setInputValue={setGender} placeholder="Enter gender" inputHeader="Gender" />
      <ButtonGradient buttonText="Continue" handleSubmit={handleSubmit} setStep={setStep} step={step} />
    </View>
  );
};

export default SignupStep2;
