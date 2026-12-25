import EvilIcons from "@expo/vector-icons/EvilIcons";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Platform,
  KeyboardAvoidingView,
  Alert,
  TextInput,
} from "react-native";
import * as Progress from "react-native-progress";
import { SafeAreaView } from "react-native-safe-area-context";

import DeliveryChecklistComponent from "@/Components/DeliveryChecklistComponent";
import { TripStopResponse } from "@/services/tripService";
import makeACall from "../../../utils/phoneCallComponent";
import axios from "axios";

import { updateTripStopStatus } from "@/services/tripService";
import { useState } from "react";



const DeliveryCheckList = () => {
  const router = useRouter();
  const {tripstop,tripCompletePrecen} = useLocalSearchParams()
  const [isLoading,setIsLoading] = useState<boolean>()

  const [isReasonModalVisible, setIsReasonModalVisible] = useState(false);
  const [failureReason, setFailureReason] = useState("");

  const tripStopDetails:TripStopResponse = JSON.parse(tripstop as string)

  const updateTripStopStatusHandler = async(status:string,failureReason:string|null)=>{
    try{
      setIsLoading(true)
      await updateTripStopStatus(tripStopDetails.tripId,tripStopDetails.tripStopId,status,failureReason)
      router.dismissAll();
    }
    catch(err){
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          alert(
            "Cannot connect to the server. Please check your internet connection or try again later."
          );
        } else {
          alert(err.response.data?.message || "Try again in few minutes");
        }
      } else {
        alert("Something went wrong.");
      }
    } finally {
        setIsLoading(false);
      
    }
  }

  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-center relative mb-2">
        <Pressable
          className="absolute left-0 bg-white p-2 rounded-full"
          onPress={() => router.back()}
        >
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </Pressable>

        <Text className="text-xl font-Poppins-Medium">{tripStopDetails.outletName}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Delivery Info */}
        <LinearGradient
          style={{
            borderRadius: 24,
            marginHorizontal: 2,
            marginVertical: 20,
            padding: 12,
          }}
          colors={["#2A44D4", "#2A44D4"]}
        >
          {/* Delivery Summary */}
          <View className="flex-row justify-between items-center my-2">
            <View>
              <Text className="font-Poppins-Light text-lg text-white">
                Delivery
              </Text>

              <Text className="font-Poppins-SemiBold text-3xl text-white">
                {tripStopDetails.tripId.substring(0,8)}
              </Text>
            </View>

            <View>
              <Progress.Circle
                size={70}
                progress={Number(tripCompletePrecen)}
                thickness={4}
                color="#ffffff"
                unfilledColor="#D1D5DB"
                borderWidth={0}
                showsText
                formatText={() => `${Math.round((Number(tripCompletePrecen) ?? 0) * 100)}%`}
                textStyle={{
                  fontFamily: "Poppins-Medium",
                  fontSize: 16,
                  color: "#ffffff",
                }}
                strokeCap="round"
              />
            </View>
          </View>
        </LinearGradient>

        {/* shop Details */}
        <View className="bg-white p-4 m-1 rounded-[24px] border border-[#E3E6EB]">
          <View className="flex-row items-center justify-between ">
            <View className="flex-1">
              <Text className="font-Poppins-Medium text-2xl">{tripStopDetails.outletName}</Text>
              <View className="flex-row items-center mt-2">
                <EvilIcons name="location" size={20} color="black" />
                <Text className="font-Poppins-Light text-base flex-1">
                  {tripStopDetails.address}
                </Text>
              </View>
            </View>
            <Pressable 
            onPress={async()=>{
              try {
                await makeACall(tripStopDetails.outletName ?? "Unknown Driver", tripStopDetails.contactNumber ?? "Unknown Number")
              } catch (error) {
                alert("Unable to open dialer");
              }
            }}>
              <View className="w-14 h-14 bg-[#EAEEFC] rounded-full items-center justify-center">
                <Feather name="phone-call" size={24} color="black" />
              </View>
            </Pressable>
          </View>

          {/* Total amount */}
          <View className="bg-[#F6F7F9] my-4 p-4 rounded-[20px] gap-2">
            <Text className="font-Poppins-Light">Total Bill Amount</Text>
            <Text className="font-Poppins-SemiBold text-4xl">LKR 25,000</Text>
          </View>

          <View className="flex-row justify-around gap-3">
            <TouchableOpacity
              className="flex-1 bg-[#EAEEFC] my-2 p-3 rounded-[24px]"
              onPress={() => router.push({pathname:'/ProductDetails',
                params:{productDetails:JSON.stringify(tripStopDetails.items)}
              })}
            >
              <Text className="text-center font-Poppins-Medium">
                View Product List
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 bg-[#EAEEFC] my-2 p-3 rounded-[24px]"
              onPress={() =>
                router.push({
                  pathname: "/(supporttabs)/FileAComplaint",
                  params: {
                    tripID: tripStopDetails.tripId,
                    tripStopID: tripStopDetails.tripStopId,
                    tripStopName: tripStopDetails.outletName,
                  },
                })
              }
            >
              <Text className="text-center font-Poppins-Medium">
                File a complaint
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* <View className="bg-white p-4 m-1 my-[20px] rounded-[24px] border-2 border-[#E3E6EB]">
     <Text className="font-Poppins-Medium text-xl m-3">
        Delivery Checklist
      </Text>
      <Checklist/>
     </View> */}

        <DeliveryChecklistComponent />

        <TouchableOpacity
          onPress={async() => {
            await updateTripStopStatusHandler("COMPLETED",null)
          }}
        >
          <View className="flex-row gap-3 bg-[#15803D] rounded-[18px] p-4 m-2 items-center justify-center">
          {isLoading && <ActivityIndicator color={"white"}/>}
            <Text className="font-Poppins-Medium text-xl text-white ">
             
              Delivery Completed
            </Text>
          </View>
        </TouchableOpacity>

        <View className="flex-row w-full gap-2">
          <TouchableOpacity
            className="flex-1"
            activeOpacity={0.75}
            onPress={async () => {
              await updateTripStopStatusHandler("SKIPPED", null);
            }}
            disabled={isLoading}
          >
            <View
              className="flex-row gap-2 bg-white border border-[#E2E8F0] rounded-[18px] p-3.5 m-2 items-center justify-center"
              style={{
                opacity: isLoading ? 0.55 : 1,
                shadowColor: "#0F172A",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <Feather name="skip-forward" size={16} color="#475569" />
              <Text className="font-Poppins-Medium text-sm text-[#334155]">
                Skip the stop
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1"
            activeOpacity={0.75}
            onPress={() => setIsReasonModalVisible(true)}
            disabled={isLoading}
          >
            <View
              className="flex-row gap-2 bg-white border border-[#E2E8F0] rounded-[18px] p-3.5 m-2 items-center justify-center"
              style={{
                opacity: isLoading ? 0.55 : 1,
                shadowColor:"#0F172A",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <Feather name="x-circle" size={16} color="#E11D48" />
              <Text className="font-Poppins-Medium text-sm text-[#E11D48]">
                Delivery Failed
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        
      </ScrollView>


{/* Model view */}
      <Modal
  visible={isReasonModalVisible}
  transparent
  animationType="fade"
  onRequestClose={() => setIsReasonModalVisible(false)}
>
  <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : undefined}
    className="flex-1 justify-center items-center bg-black/50 px-6"
  >
    <View className="bg-white w-full rounded-3xl p-5">

      <Text className="font-Poppins-SemiBold text-xl">
        Delivery Failed
      </Text>

      <Text className="font-Poppins-Regular text-gray-500 mt-2">
        Please provide a reason for the unsuccessful delivery.
      </Text>

      <TextInput
        value={failureReason}
        onChangeText={setFailureReason}
        placeholder="Enter failure reason..."
        multiline
        textAlignVertical="top"
        className="bg-gray-100 rounded-2xl p-4 mt-4 min-h-[110px] font-Poppins-Regular"
      />

      <View className="flex-row gap-3 mt-5">

        <TouchableOpacity
          className="flex-1 bg-gray-100 rounded-2xl p-3"
          onPress={() => {
            setIsReasonModalVisible(false);
            setFailureReason("");
          }}
        >
          <Text className="text-center font-Poppins-Medium">
            Cancel
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 bg-red-600 rounded-2xl p-3"
          onPress={async () => {
            if (!failureReason.trim()) {
              Alert.alert("Required", "Please enter a reason.");
              return;
            }

            await updateTripStopStatusHandler("FAILED",failureReason);

            setIsReasonModalVisible(false);
            setFailureReason("");
          }}
        >
          <Text className="text-center text-white font-Poppins-Medium">
            Submit
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  </KeyboardAvoidingView>
</Modal>
    </SafeAreaView>
  );
};

export default DeliveryCheckList;
