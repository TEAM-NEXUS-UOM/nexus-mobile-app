import { View, Text, TouchableOpacity } from "react-native";
import React, { useState,useContext } from "react";
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { AuthContext } from "@/context/AuthContext";


const CheckInCard3 = () => {
  const [isCheckedIn, setCheckIn] = useState<boolean>(false);
  const checkCheckedIn = () => {
    setCheckIn((prev) => !prev);
  };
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
      colors={["#2A44D4", "#2A44D4"]}
    >
      
      
      <View className="p-4">
        <View className="my-2 flex-row items-center">
          <MaterialIcons name="calendar-today" size={18} color="white" />
          <Text className="font-Poppins-Medium text-white pl-2 text-lg">
            {formattedDate}
          </Text>
        </View>

        <View className=" flex-row justify-between my-2">
          <View className="flex gap-2">
            <Text className="font-Poppins-Light text-white pr-2">
              Check-In Time
            </Text>
            <Text className="font-Poppins-Medium text-white text-xl">
              09:40
            </Text>
          </View>
          <View className="flex gap-2">
            <Text className="font-Poppins-Light text-white pr-2">
              Check-Out Time
            </Text>
            <Text className="font-Poppins-Medium text-white text-xl">
              Not yet
            </Text>
          </View>
        </View>
        <TouchableOpacity
          className="bg-[white] my-4 p-4 rounded-[24px]"
          onPress={async()=>{
            try{
              checkCheckedIn();
              await authContext?.logout()
            }
            catch(err){
              console.log(err);
            }
          }}
        >
          <Text
            className={`${isCheckedIn ? "text-[#34C759]" : "text-[#FF383C]"} text-center text-xl font-Poppins-Medium`}
          >
            {isCheckedIn ? "Check-In" : "Check-Out"}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default CheckInCard3;
