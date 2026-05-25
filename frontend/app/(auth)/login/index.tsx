import Form from "@/components/form/FormLogin";
import ScrollLayout from "@/components/layouts/ScrollLayout";
import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function LoginForm() {
  return (
    <ScrollLayout>
      <View className="p-4  flex-1 ">
        <View className="py-8">
          <Text className="font-BebasNeue text-4xl text-primary-50">
            Login in
          </Text>
          <Text className="font-Inter text-base text-primary-50">
            Welcome back! Please enter your details.
          </Text>
        </View>
        <Form />
        <Text className="font-Inter text-base text-primary-50 text-center">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="mt-4 font-InterSemiBold">
            Sign up
          </Link>
        </Text>
      </View>
    </ScrollLayout>
  );
}
