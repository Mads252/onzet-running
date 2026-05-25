import { View } from "react-native";
import Input from "../Input";
import ButtonGradient from "../../buttons/ButtonGradient";
type signupData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  repeatPassword: string;
};
type SignupStep1Props = {
  setStep: (step: number) => void;
  step: number;
  data: signupData;
  setData: React.Dispatch<React.SetStateAction<signupData>>;
};
const SignupStep1 = ({ setStep, step, data, setData }: SignupStep1Props) => {
  const handleSubmit = () => {
    console.log({ firstName: data.firstName, lastName: data.lastName });
  };
  return (
    <View className="flex flex-col gap-3">
      <Input
        InputValue={data.firstName}
        setInputValue={(value) =>
          setData(() => ({ ...data, firstName: value }))
        }
        placeholder="Enter first name"
        inputHeader="First Name"
      />
      <Input
        InputValue={data.lastName}
        setInputValue={(value) => setData(() => ({ ...data, lastName: value }))}
        placeholder="Enter last name"
        inputHeader="Last Name"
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
export default SignupStep1;
