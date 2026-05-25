import { Pressable, Text } from "react-native";
import { router, Href } from "expo-router";
type GreyButtonProps = {
  buttonText?: string;
  routerLink: Href;
};
const GreyButton = ({ buttonText, routerLink }: GreyButtonProps) => {
  return (
    <Pressable
      className="flex w-1/2 flex-row  justify-center items-center bg-primary-800 rounded-xl px-4 py-2"
      onPress={() => router.push(routerLink)}
    >
      <Text className="text-primary-50 font-Inter text-lg">{buttonText}</Text>
    </Pressable>
  );
};

export default GreyButton;
