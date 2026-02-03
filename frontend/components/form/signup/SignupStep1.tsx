import { View } from "react-native";
import { useState } from "react";
import Input from "../Input";
import ButtonGradient from "../../buttons/ButtonGradient";
type SignupStep1Props = {
  setStep: (step: number) => void;
  step: number;
};
const SignupStep1 = ({ setStep, step }: SignupStep1Props) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleSubmit = () => {
    console.log({ firstName, lastName });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={firstName} setInputValue={setFirstName} placeholder="Enter first name" inputHeader="First Name" />
      <Input InputValue={lastName} setInputValue={setLastName} placeholder="Enter last name" inputHeader="Last Name" />
      <ButtonGradient buttonText="Continue" handleSubmit={handleSubmit} setStep={setStep} step={step} />
    </View>
  );
};

export default SignupStep1;
