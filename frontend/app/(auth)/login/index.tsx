import Form from "@/components/form/FormLogin";
import ScrollLayout from "@/components/layouts/ScrollLayout";
import { View, Text } from "react-native";

export default function LoginForm() {
  return (
    <ScrollLayout>
      <View className="p-4  flex-1 ">
        <View className="py-8">
          <Text className="font-BebasNeue text-4xl text-primary-50">Login in & Sign up</Text>
          <Text className="font-Inter text-base text-primary-50">Welcome back! Please enter your details.</Text>
        </View>
        <Form />
      </View>
    </ScrollLayout>
  );
}
