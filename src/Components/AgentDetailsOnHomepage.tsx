import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Text, View } from "react-native";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

// Displays the signed-in agent's avatar, name, and role on the home header
const CheckInCard4 = () => {
  const authContext = useContext(AuthContext);
  return (
    <View>
      <View className="flex-row m-2 p-4 items-center justify-between">
        <View className="flex-1 items-center justify-center">
          {/* Agent avatar */}
          <View className="w-24 h-24 bg-white rounded-full items-center justify-center my-2">
            <MaterialIcons name="person-outline" size={40} color="black" />
          </View>
          {/* Agent name and role */}
          <View className="mx-5 ">
            <Text className="font-Poppins-Bold text-white text-[20px] text-center">
              {authContext?.user?.fullname}
            </Text>
            <Text className="font-Poppins-Light text-white text-[15px] text-center">
            {authContext?.user?.role}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CheckInCard4;
