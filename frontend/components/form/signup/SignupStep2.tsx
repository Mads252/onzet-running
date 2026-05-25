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
type SignupStep2Props = {
  setStep: (step: number) => void;
  step: number;
  data: signupData;
  setData: React.Dispatch<React.SetStateAction<signupData>>;
};
const SignupStep2 = ({ setStep, step, data, setData }: SignupStep2Props) => {
  const handleSubmit = () => {
    console.log(data, "CHECK");
    console.log({ birthday: data.birthday, gender: data.gender });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input
        InputValue={data.birthday}
        setInputValue={(value) => setData(() => ({ ...data, birthday: value }))}
        placeholder="Enter birthday"
        inputHeader="Birthday"
      />
      <Input
        InputValue={data.gender}
        setInputValue={(value) => setData(() => ({ ...data, gender: value }))}
        placeholder="Enter gender"
        inputHeader="Gender"
      />
      <ButtonGradient
        buttonText="Continue"
        handleSubmit={handleSubmit}
        setStep={setStep}
        step={step}
      />
    </View>
  );
};

export default SignupStep2;
