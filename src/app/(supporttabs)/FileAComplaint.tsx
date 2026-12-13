
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Feather from "@expo/vector-icons/Feather";

import { Formik } from "formik";
import * as Yup from "yup";

import DropdownComponent from "@/Components/Dropdownlist";
import ImagePickerExample from "@/Components/ImagePicker";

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

const ActiveDeliveryDetails = () => {
  const router = useRouter();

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

          <Text className="text-xl font-Poppins-Medium">
            ABC Store
          </Text>
        </View>

        <Formik
          initialValues={{
            typeOfComplaint: 0,
            briefComplaint: "",
            additionalComplaint: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            Alert.alert("Success", "Submitted for review");

            console.log({
              typeOfComplaint: values.typeOfComplaint,
              briefComplaint: values.briefComplaint.trim(),
              additionalComplaint: values.additionalComplaint.trim(),
            });

            // Call your backend API here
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
                    Type of the complaint {values.typeOfComplaint}
                  </Text>

                  <DropdownComponent
                    type={0}
                    func={(type: number) => {
                      setFieldValue("typeOfComplaint", type);
                      setFieldTouched("typeOfComplaint", true, false);
                    }}
                    alerts={!!errors.typeOfComplaint
                    }
                  />

                  {touched.typeOfComplaint &&
                    errors.typeOfComplaint && (
                      <Text className="text-red-500 text-sm ml-2 mt-1">
                        {errors.typeOfComplaint}
                      </Text>
                    )}

                  {/* Brief complaint */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Complaint (in brief)
                  </Text>

                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] mt-2 border-2 ${
                      touched.briefComplaint && errors.briefComplaint
                        ? "border-red-500"
                        : "border-[#E3E6EB]"
                    } items-center`}
                  >
                    <TextInput
                      className="flex-1 ml-2 font-Poppins-Medium"
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.briefComplaint}
                      onChangeText={handleChange("briefComplaint")}
                      onBlur={handleBlur("briefComplaint")}
                    />
                  </View>

                  {touched.briefComplaint &&
                    errors.briefComplaint && (
                      <Text className="text-red-500 text-sm ml-2 mt-1">
                        {errors.briefComplaint}
                      </Text>
                    )}

                  {/* Additional comments */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Additional Comments
                  </Text>

                  <View className="flex-row bg-white p-4 rounded-[14px] my-2 border-2 border-[#E3E6EB] items-start">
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
                      className="flex-1 ml-2 font-Poppins-Medium"
                      style={{ minHeight: 100 }}
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.additionalComplaint}
                      onChangeText={handleChange("additionalComplaint")}
                    />
                  </View>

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
                <View className="bg-[#2A44D4] rounded-[24px] p-4 m-2 items-center justify-center">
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
