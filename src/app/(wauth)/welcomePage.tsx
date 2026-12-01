
import { View, Text, Pressable } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LottieView from "lottie-react-native";
import { useRouter } from "expo-router";
import { Images } from "@/assets/assets";

const WelcomePage = () => {
  const router = useRouter();

  return (
    <SafeAreaView
      className="flex-1 bg-white p-4"
      edges={["top", "left", "right"]}
    >
      <View className="flex-1 items-center justify-center">

        <LottieView
          source={Images.delivey_animation}
          autoPlay
          loop
          resizeMode="contain"
          style={{
            width: "80%",
            height: "55%",
          }}
        />

        <Text className="text-[#2A44D4] font-Poppins-SemiBold text-3xl text-center">
          Welcome Aboard!
        </Text>

        <Text className="text-gray-500 font-Poppins-Regular text-base text-center mt-2 px-4">
          Let's make every delivery smooth and simple.
        </Text>
      </View>

      {/* Buttons */}
      <View className="flex-row mx-4 mb-6 gap-4">

        <Pressable
          onPress={() => router.push("/(wauth)/loginscreen")}
          className="flex-1 bg-[#2A44D4] py-3 rounded-full items-center"
        >
          <Text className="font-Poppins-Medium text-white text-lg">
            Log in
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/(wauth)/signunscreen')}
          className="flex-1 border-2 border-[#2A44D4] py-3 rounded-full items-center"
        >
          <Text className="font-Poppins-Medium text-[#2A44D4] text-lg">
            Sign up
          </Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
};

export default WelcomePage;
