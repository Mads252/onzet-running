import { View } from "react-native";
import Input from "../Input";
import ButtonGradient from "../../buttons/ButtonGradient";
type signupData = {
  firstName: string;
  lastName: string;
  birthday: string;
  gender: string;
  email: string;
  password: string;
  repeatPassword: string;
};
type SignupStep3Props = {
  setStep: (step: number) => void;
  step: number;
  data: signupData;
  setData: React.Dispatch<React.SetStateAction<signupData>>;
};
const SignupStep3 = ({ setStep, step, data, setData }: SignupStep3Props) => {
  const handleSubmit = () => {
    console.log(data, "CHECK");
    console.log({ email: data.email, password: data.password, repeatPassword: data.repeatPassword });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input InputValue={data.email} setInputValue={(value) => setData(() => ({ ...data, email: value }))} placeholder="Enter email" inputHeader="Email" />
      <Input InputValue={data.password} setInputValue={(value) => setData(() => ({ ...data, password: value }))} placeholder="Enter password" inputHeader="Password" />
      <Input InputValue={data.repeatPassword} setInputValue={(value) => setData(() => ({ ...data, repeatPassword: value }))} placeholder="Repeat password" inputHeader="Password" />
      <ButtonGradient buttonText="Sign Up" handleSubmit={handleSubmit} setStep={setStep} step={step} />
    </View>
  );
};

export default SignupStep3;
