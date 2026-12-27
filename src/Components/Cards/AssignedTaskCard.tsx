import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { TripResponse } from "@/services/tripService";

interface Props {
  type: number;
  trip: TripResponse;
}

// Card displaying an assigned delivery or pickup task
const AssignedTaskCard = ({ type,trip }: Props) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => {
        // Navigate to delivery or pickup details based on task type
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
        {/* Render delivery or pickup details */}
        {type ? (
          <>
            <Text className="font-Poppins-Medium text-xl">Delivery :  {`TRIP-${trip.tripId?.substring(30, 36)}` || "N/A"}</Text>
            <View className="flex-row justify-between mt-2">
              <Text className="font-Poppins-Light text-md">
                Area : {}
              </Text>
              <Text className="font-Poppins-Light text-md">
                Total Locations : {trip.stops?.length ?? 0}
              </Text>
            </View>
          </>
        ) : (
          <>
            <Text className="font-Poppins-Medium text-xl">Pickup : {`TRIP-${trip.tripId?.substring(30, 36)}` || "N/A"}</Text>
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
