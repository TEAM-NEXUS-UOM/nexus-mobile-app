import DropdownComponent from "@/components/Dropdownlist";
import Header from "@/components/Header";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import { Formik } from "formik";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

// Screen for adding a new shop
const AddNewShop = () => {
  // validation schema
  const validationSchema = Yup.object({
    shopName: Yup.string().trim().required("Shop name is required"),

    shopOwnerName: Yup.string().trim().required("Shop owner name is required"),

    contactNumber: Yup.string()
      .trim()
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
      .required("Phone number is required"),

    Location: Yup.string().trim().required("Location is required"),

    typeOfShop: Yup.string().trim().required("Shop type is required"),
  });

  return (
    <SafeAreaView className="flex-1 px-2 pb-0" edges={["top", "left", "right"]}>
      
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Top header */}
        <Header />

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Shop registration form */}
          <Formik
            initialValues={{
              shopName: "",
              shopOwnerName: "",
              contactNumber: "",
              Location: "",
              typeOfShop: "",
              specialReq: "",
            }}

            validationSchema={validationSchema}

            onSubmit={(values) => {
              console.log(values);
            }}
          >
            {({
              values,
              errors,
              handleChange,
              handleSubmit,
              setFieldValue,
              touched,
              setFieldTouched,
              handleBlur,
            }) => (
              <>
                <View className="m-2 my-4 p-2">
                  {/* Shop name field */}
                  <Text className="px-2 font-Poppins-Medium text-lg">
                    Name of the shop
                  </Text>
                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] my-2 border-2  items-center ${
                      touched.shopName && errors.shopName
                        ? "border-red-500"
                        : "border-[#E3E6EB]"
                    }`}
                  >
                    <AntDesign name="shop" size={20} color="gray" />
                    <TextInput
                      className="flex-1 ml-2 font-Poppins-Medium"
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.shopName}
                      onChangeText={handleChange("shopName")}
                      onBlur={handleBlur("shopName")}
                    />
                  </View>
                  {touched.shopName && errors.shopName && (
                    <Text className="text-red-500 px-2">{errors.shopName}</Text>
                  )}

                  {/* Shop owner name field */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Shop owner name
                  </Text>
                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] my-2 border-2  items-center ${
                      touched.shopOwnerName && errors.shopOwnerName
                        ? "border-red-500"
                        : "border-[#E3E6EB]"
                    }`}
                  >
                    <AntDesign name="user" size={20} color="gray" />
                    <TextInput
                      className="flex-1 ml-2 font-Poppins-Medium"
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.shopOwnerName}
                      onChangeText={handleChange("shopOwnerName")}
                      onBlur={handleBlur("shopOwnerName")}
                    />
                  </View>
                  {touched.shopOwnerName && errors.shopOwnerName && (
                    <Text className="text-red-500 px-2">
                      {errors.shopOwnerName}
                    </Text>
                  )}

                  {/* Contact number field */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Contact Number
                  </Text>
                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] my-2 border-2 items-center ${
                      touched.contactNumber && errors.contactNumber
                        ? "border-red-500"
                        : "border-[#E3E6EB]"
                    }`}
                  >
                    <Feather name="phone" size={20} color="gray" />
                    <TextInput
                      className="flex-1 ml-2 font-Poppins-Medium"
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      keyboardType="phone-pad"
                      value={values.contactNumber}
                      onChangeText={handleChange("contactNumber")}
                      onBlur={handleBlur("contactNumber")}
                    />
                  </View>
                  {touched.contactNumber && errors.contactNumber && (
                    <Text className="text-red-500 px-2">
                      {errors.contactNumber}
                    </Text>
                  )}

                  {/* Location field */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Location
                  </Text>
                  <View
                    className={`flex-row bg-white p-4 rounded-[14px] my-2 border-2  items-center ${
                      touched.Location && errors.Location
                        ? "border-red-500"
                        : "border-[#E3E6EB]"
                    }`}
                  >
                    <AntDesign name="environment" size={20} color="gray" />
                    <TextInput
                      className="flex-1 ml-2 font-Poppins-Medium"
                      placeholderTextColor="gray"
                      placeholder="Type here"
                      value={values.Location}
                      onChangeText={handleChange("Location")}
                      onBlur={handleBlur("Location")}
                    />
                  </View>
                  {touched.Location && errors.Location && (
                    <Text className="text-red-500 px-2">{errors.Location}</Text>
                  )}

                  {/* Shop type dropdown */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Type of the shop
                  </Text>
                  <DropdownComponent
                    type={1}
                    alerts={!!errors.typeOfShop}
                    func={(type: string) => {
                      setFieldValue("typeOfShop", type);
                      setFieldTouched("typeOfShop", true, false);
                    }}
                  />
                  {touched.typeOfShop && errors.typeOfShop && (
                    <Text className="text-red-500 px-2">
                      {errors.typeOfShop}
                    </Text>
                  )}

                  {/* Optional special requests field */}
                  <Text className="px-2 font-Poppins-Medium text-lg mt-4">
                    Special requests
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
                      value={values.specialReq}
                      onChangeText={handleChange("specialReq")}
                      onBlur={handleBlur("specialReq")}
                    />
                  </View>
                </View>
                {/* Submit form button */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    handleSubmit();
                  }}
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddNewShop;
