import { View, Text, Pressable } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LottieView from "lottie-react-native";
import { useRouter } from "expo-router";
import { Images } from "@/assets/assets";

const forgotPassword = () => {
  const router = useRouter();

  return (
    <SafeAreaView
      className="flex-1 bg-white p-4"
      edges={["top", "left", "right"]}
    >
      <View className="flex-1 items-center justify-center">
        

        <Text className="text-[#2A44D4] font-Poppins-SemiBold text-3xl text-center">
          Forgot Password?
        </Text>

        <Text className="text-gray-500 font-Poppins-Regular text-base text-center mt-4 px-4">
        You will receieve a temporary password.</Text>
        <Text className="text-gray-500 font-Poppins-Regular text-base text-center mt-1 px-4">
        Sign-in and then setup a new password </Text>
      </View>

      {/* Buttons */}
      <View className="flex-row mx-4 mb-6 gap-4">
        <Pressable
          onPress={() => router.push("/(wauth)/signupscreen")}
          className="flex-1 bg-[#2A44D4] py-3 rounded-full items-center"
        >
          <Text className="font-Poppins-Medium text-white text-lg">Request new password</Text>
        </Pressable>

        
      </View>
    </SafeAreaView>
  );
};

export default forgotPassword;
