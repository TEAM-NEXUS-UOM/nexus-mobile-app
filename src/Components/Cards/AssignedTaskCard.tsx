import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { TripResponse } from "@/services/tripService";

interface prop {
  type: number;
  trip: TripResponse;
}

const AssignedTaskCard = ({ type,trip }: prop) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => {
        if (type) {
          router.push({
            pathname: "/ActiveDeliveryDetails",
            params: { type, isOngoing: "No", trip: trip.tripId },
          });
        } else {
          router.push({
            pathname: "/ActivePickupDetails" as any,
            params: { type, isOngoing: "No" ,  trip: trip.tripId },
          });
        }
      }}
    >
      <View className="bg-[white] rounded-[24px] p-5 m-2 items-left justify-between border-2 border-[#E3E6EB]">
        {type ? (
          <>
            <Text className="font-Poppins-Medium text-xl">Delivery : {trip.tripId.substring(0,8)}</Text>
            <View className="flex-row justify-between mt-2">
              <Text className="font-Poppins-Light text-md">
                Area : {}
              </Text>
              <Text className="font-Poppins-Light text-md">
                Total Locations : {trip.stops.length}
              </Text>
            </View>
          </>
        ) : (
          <>
            <Text className="font-Poppins-Medium text-xl">Pickup : {trip.tripId.substring(0,8)}</Text>
            <View className="flex-row justify-between mt-2">
              <Text className="font-Poppins-Light text-md">
                Location : Kottawa CBL
              </Text>
              <Text className="font-Poppins-Light text-md">
                Pickup time : 10:30am
              </Text>
            </View>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default AssignedTaskCard;
