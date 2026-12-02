
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const WelcomePage = () => {
  const router = useRouter();

  return (
    <SafeAreaView
      className="flex-1 bg-white"
      edges={["top", "left", "right"]}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="flex-1 px-6">

          {/* Scrollable Content */}
          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: "center",
              paddingVertical: 30,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Heading */}
            <View className="items-center mb-8">
              <Text className="text-[#2A44D4] font-Poppins-SemiBold text-3xl text-center">
                Register here!
              </Text>

              <Text className="text-gray-500 font-Poppins-Regular text-xl text-center mt-2 px-4">
              Provide the company provided username and password and register...
              </Text>
            </View>

            {/* Input Fields */}
            <View className="w-full gap-4">

              {/* Username */}
              <View className="flex-row bg-white p-4 rounded-[14px] border-2 border-[#E3E6EB] items-center">
                <FontAwesome6
                  name="user"
                  size={20}
                  color="gray"
                />

                <TextInput
                  className="flex-1 ml-3 font-Poppins-Medium"
                  placeholder="Username"
                  placeholderTextColor="gray"
                />
              </View>

              {/* Password */}
              <View className="flex-row bg-white p-4 rounded-[14px] border-2 border-[#E3E6EB] items-center">
                

                <TextInput
                  className="flex-1 ml-3 font-Poppins-Medium"
                  placeholder="Company Provided Password"
                  placeholderTextColor="gray"
                  secureTextEntry
                />
              </View>

              {/*New Password */}
              <View className="flex-row bg-white p-4 rounded-[14px] border-2 border-[#E3E6EB] items-center">
                <FontAwesome6
                  name="key"
                  size={20}
                  color="gray"
                />

                <TextInput
                  className="flex-1 ml-3 font-Poppins-Medium"
                  placeholder="New Password"
                  placeholderTextColor="gray"
                  secureTextEntry
                />
              </View>

              {/*Confirm Password */}
              <View className="flex-row bg-white p-4 rounded-[14px] border-2 border-[#E3E6EB] items-center">
                

                <TextInput
                  className="flex-1 ml-3 font-Poppins-Medium"
                  placeholder="Confirm Password"
                  placeholderTextColor="gray"
                  secureTextEntry
                />
              </View>

            </View>
          </ScrollView>

          {/* Bottom Buttons */}
          <View className="gap-4 pt-4 pb-6 my-3">

            <Pressable
              onPress={() => router.push("/(wauth)/loginscreen")}
              className="bg-[#2A44D4] py-4 rounded-full items-center"
            >
              <Text className="font-Poppins-Medium text-white text-lg">
                Register
              </Text>
            </Pressable>

            

      

          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default WelcomePage;
