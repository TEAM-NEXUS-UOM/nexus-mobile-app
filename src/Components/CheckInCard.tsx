import { AuthContext } from "@/context/AuthContext";
import {
  checkAgentIn,
  checkAgentOut,
  checkAgentShift,
  CheckInInfo,
} from "@/services/agentCheckIn";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

// Card for tracking and toggling the agent's daily check-in and check-out
const CheckInCard3 = () => {
  type ShiftStatus =
    "NOT_CHECKED_IN" | "CHECKED_IN" | "CHECKED_OUT" | "CHECKING";
  const [shiftStatus, setShiftStatus] = useState<ShiftStatus>("CHECKING");
  const [shiftInfo, setShiftInfo] = useState<CheckInInfo | null>();
  const [isLoading, setLoading] = useState<boolean>(true);

  // Format ISO timestamp to local 24-hour time
  const getTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  // Check the agent's current shift status on screen focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      setLoading(true);
      const checkAgentDailyShift = async () => {
        try {
          //get agent shift status
          const data = await checkAgentShift();
          setShiftInfo(data);

          // if check out time is null then the agent is checked in
          if (data.checkOutAt == null) {
            setShiftStatus("CHECKED_IN");
          } else {
            // if check out time is not null then the agent is checked out
            setShiftStatus("CHECKED_OUT");
          }
        } catch (err) {
          if (!isActive) return;
          if (axios.isAxiosError(err)) {
            // if the response is 404 then the agent is not checked in
            if (err.response?.status === 404) {
              setShiftStatus("NOT_CHECKED_IN");
              setShiftInfo(null);
            } else if (!err.response) {
              alert(
                "Cannot connect to the server. Please check your internet connection or try again later."
              );
            } else {
              alert(err.response.data?.message || "Something went wrong.");
              console.log(err);
            }
          } else {
            alert("Something went wrong.");
          }
        } finally {
          if (isActive) setLoading(false);
        }
      };
      checkAgentDailyShift();

      return () => {
        isActive = false;
      };
    }, [])
  );

  // Format today's date for display
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const authContext = useContext(AuthContext);
  return (
    <LinearGradient
      style={{ borderRadius: 24, marginHorizontal: 4 }}
      colors={["#3653E5", "#2A44D4", "#1B2E9E"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View className="p-4">
        {/* Current date header */}
        <View className="my-2 flex-row items-center">
          <MaterialIcons name="calendar-today" size={18} color="#C7D6FF" />
          <Text className="font-Poppins-Medium text-[#F8FAFF] pl-2 text-lg">
            {formattedDate}
          </Text>
        </View>

        {/* Check-in and check-out timestamps */}
        <View className=" flex-row justify-between my-2">
          {/* check in timestamp */}
          <View className="flex gap-2">
            <Text className="font-Poppins-Light text-[#C7D6FF] pr-2">
              Check-In Time
            </Text>
            <Text className="font-Poppins-Medium text-white text-xl">
              {shiftInfo?.checkInAt == null
                ? "Not yet"
                : getTime(shiftInfo.checkInAt)}
            </Text>
          </View>

          {/* check out timestamp */}
          <View className="flex gap-2">
            <Text className="font-Poppins-Light text-[#C7D6FF] pr-2">
              Check-Out Time
            </Text>
            <Text className="font-Poppins-Medium text-white text-xl">
              {shiftInfo?.checkOutAt == null
                ? "Not yet"
                : getTime(shiftInfo.checkOutAt)}
            </Text>
          </View>
        </View>
        {/* Check-in / check-out action button */}
        <TouchableOpacity
          disabled={shiftStatus == "CHECKED_OUT"}
          className="bg-[#F8FAFF] my-4 p-3 rounded-[24px]"
          onPress={async () => {
            try {
              setLoading(true);
              // if agent is not checked in then check in
              if (shiftStatus == "NOT_CHECKED_IN") {
                const response = await checkAgentIn();
                setShiftInfo(response);

                setShiftStatus("CHECKED_IN");
              } else if (shiftStatus == "CHECKED_IN") {
                // if agent is checked in then check out
                const response = await checkAgentOut();
                setShiftInfo(response);

                setShiftStatus("CHECKED_OUT");
              }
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
            } finally {
              setLoading(false);
            }
          }}
        >
          <>
            {/* show check out button if agent is checked in */}
            {shiftStatus == "CHECKED_IN" && (
              <View className="flex-row items-center justify-center gap-3">
                {isLoading && <ActivityIndicator color="#E11D48" />}
                <Text
                  className={`text-[#E11D48] text-center text-lg font-Poppins-Medium`}
                >
                  Check-Out
                </Text>
              </View>
            )}
            {/* show check in button if agent is not checked in */}
            {shiftStatus == "NOT_CHECKED_IN" && (
              <View className="flex-row items-center justify-center gap-3">
                {isLoading && <ActivityIndicator color="#059669" />}
                <Text
                  className={`text-[#059669] text-center text-xl font-Poppins-Medium`}
                >
                  Check-In
                </Text>
              </View>
            )}
            {/* show loading if agent is checking */}
            {shiftStatus == "CHECKING" && (
              <View className="flex-row items-center justify-center gap-3">
                {isLoading && <ActivityIndicator color="#2A44D4" />}
              </View>
            )}
            {/* show shift ended if agent is checked out */}
            {shiftStatus == "CHECKED_OUT" && (
              <Text
                className={`text-[#64748B] text-center text-xl font-Poppins-Medium`}
              >
                Shift Ended
              </Text>
            )}
          </>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default CheckInCard3;
