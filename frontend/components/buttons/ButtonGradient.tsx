import { LinearGradient } from "expo-linear-gradient";
import { Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

type ButtonGradientProps = {
  handleSubmit: () => void;
  buttonText: string;
  step?: number | undefined;
  setStep?: (step: number) => void | undefined;
};
const ButtonGradient = ({
  handleSubmit,
  buttonText,
  step,
  setStep,
}: ButtonGradientProps) => {
  const router = useRouter();
  const buttonPress = () => {
    handleSubmit();
    if (setStep && step !== undefined) {
      if (step === 2) {
        router.push("/");
      }
      setStep(step + 1);
    }
  };
  return (
    <LinearGradient
      style={{ borderRadius: 100, overflow: "hidden" }}
      // Button Linear Gradient
      colors={["#852170", "#CF414B"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <Pressable
        className="p-4  rounded-[8px] overflow-hidden"
        onPress={() => {
          buttonPress();
        }}
      >
        <Text className="text-primary-50 text-center font-InterSemiBold">
          {buttonText}
        </Text>
      </Pressable>
    </LinearGradient>
  );
};

export default ButtonGradient;
