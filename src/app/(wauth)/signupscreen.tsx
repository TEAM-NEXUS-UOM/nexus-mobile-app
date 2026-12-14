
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
import AntDesign from "@expo/vector-icons/AntDesign";
import { Formik } from "formik";
import * as Yup from "yup";

const signupscreen = () => {
  const router = useRouter();

  const validationSchema = Yup.object({
    Username: Yup.string()
      .trim()
      .required("Username is required"),

    CompanyPassword: Yup.string()
      .required("Company provided password is required"),

    NewPassword: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[a-z]/, "Must contain at least one lowercase letter")
      .matches(/[0-9]/, "Must contain at least one number")
      .matches(/[^A-Za-z0-9]/, "Must contain at least one special character")
      .required("New password is required"),

    ConfirmPassword: Yup.string()
      .oneOf([Yup.ref("NewPassword")], "Passwords must match")
      .required("Please confirm your password"),
  });

  return (
    <SafeAreaView
      className="flex-1 bg-white"
      edges={["top", "left", "right"]}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Formik
          initialValues={{
            Username: "",
            CompanyPassword: "",
            NewPassword: "",
            ConfirmPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
          }}
        >
          {({ values, handleChange, handleSubmit, touched, errors }) => (
            <View className="flex-1 px-6">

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
                  <View>
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.Username && errors.Username
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      } items-center`}
                    >
                      <FontAwesome6 name="user" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="Username"
                        placeholderTextColor="gray"
                        value={values.Username}
                        onChangeText={handleChange("Username")}
                        autoCapitalize="none"
                      />
                    </View>

                    {touched.Username && errors.Username && (
                      <View className="flex-row items-center mt-1">
                        <AntDesign name="info-circle" size={15} color="#ef4444" />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.Username}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Company Provided Password */}
                  <View>
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.CompanyPassword && errors.CompanyPassword
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      } items-center`}
                    >
                      <FontAwesome6 name="key" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="Company Provided Password"
                        placeholderTextColor="gray"
                        secureTextEntry
                        value={values.CompanyPassword}
                        onChangeText={handleChange("CompanyPassword")}
                      />
                    </View>

                    {touched.CompanyPassword && errors.CompanyPassword && (
                      <View className="flex-row items-center mt-1">
                        <AntDesign name="info-circle" size={15} color="#ef4444" />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.CompanyPassword}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* New Password */}
                  <View>
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.NewPassword && errors.NewPassword
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      } items-center`}
                    >
                      <FontAwesome6 name="key" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="New Password"
                        placeholderTextColor="gray"
                        secureTextEntry
                        value={values.NewPassword}
                        onChangeText={handleChange("NewPassword")}
                      />
                    </View>

                    {touched.NewPassword && errors.NewPassword && (
                      <View className="flex-row items-center mt-1">
                        <AntDesign name="info-circle" size={15} color="#ef4444" />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.NewPassword}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Confirm Password */}
                  <View>
                    <View
                      className={`flex-row bg-white p-4 rounded-[14px] border-2 ${
                        touched.ConfirmPassword && errors.ConfirmPassword
                          ? "border-red-500"
                          : "border-[#E3E6EB]"
                      } items-center`}
                    >
                      <FontAwesome6 name="lock" size={20} color="gray" />

                      <TextInput
                        className="flex-1 ml-3 font-Poppins-Medium"
                        placeholder="Confirm Password"
                        placeholderTextColor="gray"
                        secureTextEntry
                        value={values.ConfirmPassword}
                        onChangeText={handleChange("ConfirmPassword")}
                      />
                    </View>

                    {touched.ConfirmPassword && errors.ConfirmPassword && (
                      <View className="flex-row items-center mt-1">
                        <AntDesign name="info-circle" size={15} color="#ef4444" />
                        <Text className="text-red-500 text-sm ml-2">
                          {errors.ConfirmPassword}
                        </Text>
                      </View>
                    )}
                  </View>

                </View>
              </ScrollView>

              {/* Bottom Buttons */}
              <View className="gap-4 pt-4 pb-6 my-3">
                <Pressable
                  onPress={() => handleSubmit()}
                  className="bg-[#2A44D4] py-4 rounded-full items-center"
                >
                  <Text className="font-Poppins-Medium text-white text-lg">
                    Register
                  </Text>
                </Pressable>
              </View>

            </View>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default signupscreen;
