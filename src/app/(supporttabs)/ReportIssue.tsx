import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as Progress from "react-native-progress";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { reportIssue } from "@/services/tripService";
import axios from "axios";

// Screen for reporting trip-level issues during a delivery
const ReportIssue = () => {
  const router = useRouter();
  const { tripID, tripCompletePercent } = useLocalSearchParams<{
    tripID: string;
    tripCompletePercent: string;
  }>();

  // Form inputs and submission loading state
  const [issue, setIssue] = useState<string>("");

  //issue type is set to OTHER by default
  const [issueType, setIssueType] = useState<string>("OTHER");
  // isSelected is used to highlight the selected quick action
  const [isSelected, setIsSelected] = useState<number>();

  const [isLoading, setIsLoading] = useState<boolean>();

  // Preset issue types for quick selection
  const quickActionList = [
    {
      icon: "truck",
      text: "Vehicle Breakdown or Accident",
      status: "VEHICLE_BREAKDOWN",
    },
    {
      icon: "alert-triangle",
      text: "Traffic or road delays",
      status: "ROAD_BLOCKED",
    },
    {
      icon: "package",
      text: "Damaged or shifted cargo",
      status: "CARGO_ISSUE",
    },
  ] as const;

  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      {/* Adjust layout when the keyboard is open */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        {/* Top navigation bar */}
        <View className="flex-row items-center justify-center relative my-4">
          <Pressable
            className="absolute left-0 bg-white p-2 rounded-full"
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back" size={24} color="black" />
          </Pressable>

          <Text className="text-xl font-Poppins-Medium">Report an Issue</Text>
        </View>

        <ScrollView>
          <>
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
              <View className="flex-row justify-between items-center my-4">
                <View>
                  <Text className="font-Poppins-Light text-lg text-white">
                    Delivery
                  </Text>

                  <Text className="font-Poppins-SemiBold text-3xl text-white">
                  {`TRIP-${tripID.substring(30, 36)}` || "N/A"}
                  </Text>
                </View>

                <View>
                  <Progress.Circle
                    size={70}
                    progress={Number(tripCompletePercent)}
                    thickness={4}
                    color="#ffffff"
                    unfilledColor="#D1D5DB"
                    borderWidth={0}
                    showsText
                    formatText={() =>
                      `${Math.round(Number(tripCompletePercent) * 100)}%`
                    }
                    textStyle={{
                      fontFamily: "Poppins-Medium",
                      fontSize: 16,
                      color: "#ffffff",
                    }}
                    strokeCap="round"
                  />
                </View>
              </View>

              {/* Action Buttons */}
              <View className="flex-row justify-around gap-3">
                <TouchableOpacity
                  className="flex-1 bg-white my-1 p-3 rounded-[24px]"
                  onPress={() => console.log("Call Driver")}
                >
                  <Text className="text-center font-Poppins-Medium">
                    Call head office
                  </Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </>
          {/* Quick issue category options */}
          <Text className="font-Poppins-Medium text-lg my-1 mx-2">
            Quick Actions
          </Text>

          {quickActionList.map((action, index) => (
            <TouchableOpacity
              key={index}
              className={`flex-row m-2 items-center p-2 px-3 bg-[white] rounded-[14px] border  ${isSelected == index ? "border-gray-600" : "border-gray-300"}  `}
              onPress={() => {
                setIssueType(action.status);
                setIsSelected(index);
              }}
            >
              <Feather name={action.icon} size={18} color="gray" />
              <Text className="font-Poppins-Medium text-lg my-1 mx-2 text-[gray]">
                {action.text}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Issue description input */}
          <Text className="font-Poppins-Medium text-lg my-1 mx-2">
            State the issue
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
              onChangeText={setIssue}
            />
          </View>
        </ScrollView>
        {/* Submit issue button */}
        <TouchableOpacity
          onPress={async () => {
            try {
              setIsLoading(true);
              // trim the issue to remove extra spaces
              const cleanedIssue = issue?.trim();

              if (cleanedIssue) {
                await reportIssue(tripID, issueType, null, cleanedIssue);
                Alert.alert(
                  "Issue Reported",
                  "The issue has been successfully reported.",
                  [{ text: "OK" }]
                );
                router.back();
              } else {
                Alert.alert("Missing Issue", "Please enter an issue.", [
                  { text: "OK" },
                ]);
              }
            } catch (err) {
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
            } finally {
              setIsLoading(false);
            }
          }}
        >
          <View className="bg-[#2A44D4] flex-row gap-3 rounded-[24px] p-4 m-2 items-center justify-center">
            {isLoading && <ActivityIndicator color={"white"} />}
            <Text className="font-Poppins-SemiBold text-xl text-white ">
              Report Issue
            </Text>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ReportIssue;
