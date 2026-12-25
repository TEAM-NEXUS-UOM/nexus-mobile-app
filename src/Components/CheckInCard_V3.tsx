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

const CheckInCard3 = () => {
  type shiftStatus =
    "NOT_CHECKED_IN" | "CHECKED_IN" | "CHECKED_OUT" | "CHECKING";
  const [shiftStatus, setShiftStatus] = useState<string>("CHECKING");
  const [shiftInfo, setShiftInfo] = useState<CheckInInfo | null>();
  const [isLoading, setLoading] = useState<boolean>(true);

  const getTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     checkAgentDailyShift();

  //   }, 30000); // 30 seconds

  //   return () => clearInterval(interval);
  // }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      setLoading(true);
      const checkAgentDailyShift = async () => {
        try {
          const data = await checkAgentShift();
          console.log("agent shift check!");
          setShiftInfo(data);

          if (data.checkOutAt == null) {
            setShiftStatus("CHECKED_IN");
          } else {
            setShiftStatus("CHECKED_OUT");
          }
        } catch (err) {
          if (!isActive) return;
          if (axios.isAxiosError(err)) {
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
        <View className="my-2 flex-row items-center">
          <MaterialIcons name="calendar-today" size={18} color="#C7D6FF" />
          <Text className="font-Poppins-Medium text-[#F8FAFF] pl-2 text-lg">
            {formattedDate}
          </Text>
        </View>

        <View className=" flex-row justify-between my-2">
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
        <TouchableOpacity
          disabled={shiftStatus == "CHECKED_OUT"}
          className="bg-[#F8FAFF] my-4 p-3 rounded-[24px]"
          onPress={async () => {
            try {
              setLoading(true);
              if (shiftStatus == "NOT_CHECKED_IN") {
                const response = await checkAgentIn();
                setShiftInfo(response);

                setShiftStatus("CHECKED_IN");
              } else if (shiftStatus == "CHECKED_IN") {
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

            {shiftStatus == "CHECKING" && (
              <View className="flex-row items-center justify-center gap-3">
                {isLoading && <ActivityIndicator color="#2A44D4" />}
              </View>
            )}

            {shiftStatus == "CHECKED_OUT" && (
              <Text
                className={`text-[#64748B] text-center text-xl font-Poppins-Medium`}
              >
                Shift Ended
              </Text>
            )}
          </>
          {/* <Text
            className={`${isCheckedIn ? "text-[#34C759]" : "text-[#FF383C]"} text-center text-xl font-Poppins-Medium`}
          >
            {isCheckedIn ? "Check-In" : "Check-Out"}
          </Text> */}
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default CheckInCard3;
