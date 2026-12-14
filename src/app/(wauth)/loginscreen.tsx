import React from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { ActivityIndicator } from "react-native";

import { Formik } from "formik";
import * as Yup from "yup";

import api from "@/api/api";
import { saveToken } from "@/services/tokenService";
import { login } from "@/services/authService";
import axios from "axios";

import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Try } from "expo-router/build/views/Try.js";

const loginscreen = () => {
  const router = useRouter();
  const authContext = useContext(AuthContext);

  const validationSchema = Yup.object({
    Username: Yup.string()
      .trim()
      .required("Username is required")
      .email("Please enter a valid email"),

    Password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .matches(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character"
      )
      .required("Password is required"),
  });

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Formik
          initialValues={{
            Username: "",
            Password: "",
          }}

          validationSchema={validationSchema}

          onSubmit={async (values, { setSubmitting }) => {
            try {
              await authContext!.login(values.Username, values.Password);

              alert("Login Succesfull");

              router.navigate("/(maintabs)");
            } catch (error) {
              if (axios.isAxiosError(error)) {
                if (!error.response) {
                  alert(
                    "Cannot connect to the server. Please check your internet connection or try again later."
                  );
                } else {
                  alert(
                    error.response.data?.message || "Invalid email or password."
                  );
                }
              } else {
                alert("Something went wrong.");
              }
            }
            finally{
              setSubmitting(false);
            }
          }}
        >
          {({ values, handleChange, handleSubmit, touched, errors,isSubmitting }) => (
            <>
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
                      Login here!
                    </Text>

                    <Text className="text-gray-500 font-Poppins-Regular text-xl text-center mt-2 px-4">
                      Welcome back you’ve{"\n"}
                      been missed!
                    </Text>
                  </View>

                  {/* Input Fields */}
                  <View className="w-full gap-4">
                    {/* Username */}
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.Username && errors.Username
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      }  items-center`}
                    >
                      <FontAwesome6 name="user" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="Username"
                        placeholderTextColor="gray"
                        value={values.Username}
                        onChangeText={handleChange("Username")}
                      />
                    </View>
                    {touched.Username && errors.Username && (
                      <View className="flex-row items-center">
                        <AntDesign
                          name="info-circle"
                          size={15}
                          color="#ef4444"
                        />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.Username}
                        </Text>
                      </View>
                    )}

                    {/* Password */}
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.Password && errors.Password
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      } items-center`}
                    >
                      <FontAwesome6 name="key" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="Password"
                        placeholderTextColor="gray"
                        secureTextEntry
                        value={values.Password}
                        onChangeText={handleChange("Password")}
                      />
                    </View>
                    {touched.Password && errors.Password && (
                      <View className="flex-row items-center">
                        <AntDesign
                          name="info-circle"
                          size={15}
                          color="#ef4444"
                        />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.Password}
                        </Text>
                      </View>
                    )}
                  </View>
                </ScrollView>

                {/* Bottom Buttons */}
                <View className="gap-4 pt-4 pb-6 my-3">
                  <Pressable
                    onPress={() => handleSubmit()}
                    className="flex-row items-center justify-center gap-4 bg-[#2A44D4] py-4 rounded-full items-center"
                  >
                    {isSubmitting &&  <ActivityIndicator color="white" />}
                    <Text className="font-Poppins-Medium text-white text-lg">
                      Log in
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => router.push("/(wauth)/forgotPassword")}
                    className="py-4 rounded-full items-center"
                  >
                    <Text className="font-Poppins-Medium text-gray text-md">
                      Forgot your password?
                    </Text>
                  </Pressable>
                </View>
              </View>
            </>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default loginscreen;
