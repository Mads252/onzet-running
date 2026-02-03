import { LinearGradient } from "expo-linear-gradient";
import { Text, Pressable } from "react-native";
type ButtonGradientProps = {
  handleSubmit: () => void;
  buttonText: string;
};
const ButtonGradient = ({ handleSubmit, buttonText }: ButtonGradientProps) => {
  return (
    <LinearGradient
      style={{ borderRadius: 8, overflow: "hidden" }}
      // Button Linear Gradient
      colors={["#852170", "#CF414B"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <Pressable className="p-4  rounded-[8px] overflow-hidden" onPress={handleSubmit}>
        <Text className="text-primary-50 text-center font-InterSemiBold">{buttonText}</Text>
      </Pressable>
    </LinearGradient>
  );
};

export default ButtonGradient;
