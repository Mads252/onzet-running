import { Pressable } from "react-native";
import { Image } from "expo-image";
type BackwardButtonProps = {
  setStep: (step: number) => void;
  step: number;
};
const BackwardButton = ({ setStep, step }: BackwardButtonProps) => {
  return (
    <Pressable
      onPress={() => {
        if (step > 1) {
          console.log("Decreasing step to", step - 1);
          setStep(step - 1);
        } else if (step === 1) {
          console.log("At first step, cannot go back further");
        }

        console.log(step, "Back pressed nothing happened");
      }}
      className="mb-4 bg-primary-1000 border-2 border-primary-800 content-fit rounded-[8px] w-10 h-10 items-center justify-center"
    >
      <Image style={{ width: 20, height: 20 }} source={require("../../assets/icons/arrowBack.svg")} />
    </Pressable>
  );
};

export default BackwardButton;
