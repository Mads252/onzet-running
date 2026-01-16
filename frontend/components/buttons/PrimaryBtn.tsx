import { Pressable, Text } from "react-native";

type PrimaryBtnProps = {
  btn_text: string;
};

const PrimaryBtn = ({ btn_text }: PrimaryBtnProps) => {
  return (
    <Pressable onPress={() => console.log("Pressed Primary Button")}>
      <Text>{btn_text}</Text>
    </Pressable>
  );
};

export default PrimaryBtn;
