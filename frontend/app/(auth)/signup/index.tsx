import SignupStep1 from "@/components/form/signup/SignupStep1";
import SignupStep2 from "@/components/form/signup/SignupStep2";
import SignupStep3 from "@/components/form/signup/SignupStep3";
import ScrollLayout from "@/components/layouts/ScrollLayout";
import { View, Text } from "react-native";
import { useState } from "react";
import BackwardButton from "@/components/buttons/BackwardButton";
export default function SignUpForm() {
  const [step, setStep] = useState(1);

  return (
    <ScrollLayout>
      <View className="p-4  flex-1 ">
        <BackwardButton setStep={setStep} step={step} />
        <View className="pb-6">
          <Text className="font-BebasNeue text-4xl text-primary-50">Sign up</Text>
          <Text className="font-Inter text-base text-primary-50">Welcome! Please enter your details.</Text>
        </View>
        {step === 1 && <SignupStep1 setStep={setStep} step={step} />}
        {step === 2 && <SignupStep2 setStep={setStep} step={step} />}
        {step === 3 && <SignupStep3 setStep={setStep} step={step} />}
        {/* Make a view, that will show if it somehow fails or gets above step 3 */}
      </View>
    </ScrollLayout>
  );
}
