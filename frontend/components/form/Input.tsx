import { View, Text, TextInput } from "react-native";
type InputProps = {
  InputValue: string;
  setInputValue: (e: string) => void;
  placeholder?: string;
  inputHeader: string;
};
const Input = ({
  InputValue,
  setInputValue,
  placeholder,
  inputHeader,
}: InputProps) => {
  return (
    <View>
      <Text className="pl-4 pb-1 text-primary-50 font-InterSemiBold">
        {inputHeader}
      </Text>
      <TextInput
        className=" border-primary-800 border-2 bg-primary-1000 text-primary-300 p-4 rounded-full"
        value={InputValue}
        onChangeText={setInputValue}
        placeholder={placeholder}
        secureTextEntry={inputHeader === "Password"}
      />
    </View>
  );
};

export default Input;
