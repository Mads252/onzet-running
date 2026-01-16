import { Pressable, Text } from "react-native";

type PrimaryBtnProps = {
  btn_text: string;
};

const PrimaryBtn = ({ btn_text }: PrimaryBtnProps) => {
  return (
    <Pressable className="bg-red-500 p-4 rounded" onPress={() => console.log("Pressed Primary Button")}>
      <Text className="text-white">{btn_text}</Text>
    </Pressable>
  );
};

export default PrimaryBtn;
