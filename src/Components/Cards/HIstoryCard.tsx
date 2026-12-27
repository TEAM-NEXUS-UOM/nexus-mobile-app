import { View, Text, TouchableOpacity } from "react-native";
import React, { useCallback } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  type: number;
  tripID: string;
  tripDate: string;
}

const HistoryCard = ({ type, tripID, tripDate }: Props) => {
  const router = useRouter();

  return (
    <View className="bg-[white] rounded-[24px] p-5 m-2 items-left justify-between border-2 border-[#E3E6EB]">
      {type ? (
        <View className="flex-row justify-between">
          <View>
            <Text className="font-Poppins-Medium text-xl">Delivery</Text>
            <Text className="font-Poppins-Light text-xl">
              {`TRIP-${tripID?.substring(30, 36)}` || "N/A"}
            </Text>
          </View>

          <View>
            <Text className="font-Poppins-Medium text-xl">
              Date
            </Text>
            <Text className="font-Poppins-Light text-lg">
            {tripDate}
            </Text>
          </View>
        </View>
      ) : (
        <>
          <Text className="font-Poppins-Medium text-xl">
            Pickup : {`TRIP-${tripID?.substring(30, 36)}` || "N/A"}
          </Text>

          <Text className="font-Poppins-Light text-lg">Date : {tripDate}</Text>
        </>
      )}

      <TouchableOpacity
        activeOpacity={0.8}
        disabled
        className="bg-[#2A44D4] mt-5 py-3 rounded-2xl flex-row items-center justify-center"
        onPress={() => {
          if (type) {
            router.push({
              pathname: "/ActiveDeliveryDetails",
              params: { type, isActive: 0, tripID },
            });
          } else {
            router.push({
              pathname: "/ActivePickupDetails" as any,
              params: { type, isActive: 0, tripID },
            });
          }
        }}
      >
        <Text className="text-white font-Poppins-Medium text-sm">
          View Report
        </Text>

        <Ionicons
          name="arrow-forward"
          size={16}
          color="white"
          style={{ marginLeft: 8 }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default HistoryCard;
