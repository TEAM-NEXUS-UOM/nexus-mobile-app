import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { Formik } from "formik";
import * as Yup from "yup";

import DropdownComponent from "@/Components/Dropdownlist";
import ImagePickerExample from "../../../utils/ImagePicker";
import { useState } from "react";
import axios from "axios";
import { reportIssue } from "@/services/tripService";

// Validation schema
const validationSchema = Yup.object({
  typeOfComplaint: Yup.number()
    .notOneOf([0], "Please select a complaint type")
    .required("Complaint type is required"),

  briefComplaint: Yup.string()
    .trim()
    .min(5, "Minimum 5 characters required")
    .required("Please enter a complaint"),
});

const complaint_types = [
  "",
  "PRODUCT_DEFECT",
  "PRODUCT_RETURN",
  "PAYMENT_ISSUE",
];

const ActiveDeliveryDetails = () => {
  const router = useRouter();

  const [isLoading,setIsLoading] = useState<boolean>();

  const { tripID, tripStopID, tripStopName } = useLocalSearchParams<
  {tripID:string,
  tripStopID:string,
  tripStopName:string}>();

  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View className="flex-row items-center justify-center relative my-4">
          <Pressable
            className="absolute left-0 bg-white p-2 rounded-full"
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back" size={24} color="black" />
          </Pressable>

          <Text className="text-xl font-Poppins-Medium">{tripStopName}</Text>
        </View>

        <Formik
          initialValues={{
            typeOfComplaint: 0,
            briefComplaint: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            try {
              console.log(complaint_types[values.typeOfComplaint])
              setIsLoading(true)          
                const response = await reportIssue(tripID,complaint_types[values.typeOfComplaint],tripStopID,values.briefComplaint)
                console.log(response)
                Alert.alert(
                  "Issue Reported",
                  "The issue has been successfully reported.",
                  [{ text: "OK" }]
                );
                router.back()
              
            } catch(err) {
              if (axios.isAxiosError(err)) {
                if (!err.response) {
                  alert(
                    "Cannot connect to the server. Please check your internet connection or try again later."
                  );
                } else {
                  alert(
                    err.response.data?.message || "Try again in few minutes"
                  );
                }
              } else {
                alert("Something went wrong.");
              }
            }
            finally{
              setIsLoading(false)
            }
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            setFieldValue,
            setFieldTouched,
          }) => (
            <>
              <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                <View className="m-2 p-2">
                  {/* Complaint type */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Type of the complaint
                    
                  </Text>

                  <DropdownComponent
                    type={0}
                    func={(type: number) => {
                      setFieldValue("typeOfComplaint", type);
                      setFieldTouched("typeOfComplaint", true, false);
                    }}
                    alerts={!!errors.typeOfComplaint}
                  />

                  {touched.typeOfComplaint && errors.typeOfComplaint && (
                    <Text className="text-red-500 text-sm ml-2 mt-1">
                      {errors.typeOfComplaint}
                    </Text>
                  )}

                  {/* Brief complaint */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Complaint (in brief)
                  </Text>

                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] my-2 border-2 border-[#E3E6EB] items-start ${errors.briefComplaint && touched.briefComplaint ? "border-[red]" : "border-[#E3E6EB]"}`}
                  >
                    <Feather
                      name="edit-3"
                      size={20}
                      color="gray"
                      style={{ marginTop: 4 }}
                    />

                    <TextInput
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                      className={`flex-1 ml-2 font-Poppins-Medium`}
                      style={{ minHeight: 100 }}
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.briefComplaint}
                      onChangeText={handleChange("briefComplaint")}
                      onBlur={handleBlur("briefComplaint")}
                    />
                  </View>

                  {touched.briefComplaint && errors.briefComplaint && (
                    <Text className="text-red-500 text-sm ml-2 mt-1">
                      {errors.briefComplaint}
                    </Text>
                  )}

                  {/* Attachments */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-2">
                    Upload photos or documents
                  </Text>

                  <ImagePickerExample />
                </View>
              </ScrollView>

              {/* Submit */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleSubmit()}
              >
                <View className="bg-[#2A44D4] flex-row gap-3 rounded-[24px] p-4 m-2 items-center justify-center">
                  {isLoading&& <ActivityIndicator color={"white"}/>}
                  <Text className="font-Poppins-SemiBold text-xl text-white">
                    Submit for review
                  </Text>
                </View>
              </TouchableOpacity>
            </>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ActiveDeliveryDetails;
