import { View, Text, Pressable, TouchableOpacity } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import React from "react";

import * as Progress from "react-native-progress";
import { useRouter } from "expo-router";
import { TripResponse } from "@/services/tripService";

interface Props {
  type: number;
  trip: TripResponse;
}

// Card displaying an in-progress delivery or pickup task
const OngoingTaskCard = ({ type, trip }: Props) => {
  const router = useRouter();

  // Calculate completion progress across all stops
  const tripCompletePercent = trip?.stops?.length
    ? trip.stops.filter((stop) => stop.status === "COMPLETED").length /
    trip.stops.length
    : 0;

  return (
    <View className="bg-[white] rounded-[20px] p-3 mx-2 my-2 flex-row items-center justify-between border-2 border-[#E3E6EB]">
      <View className="p-2 mr-2">
        <Text
          className="font-Poppins-Medium text-xl w-[200px]"
          numberOfLines={1}
        >
          {type ? "Delivery : " : "Pickup : "}
          {`TRIP-${trip.tripId?.substring(30, 36)}` || "N/A"}
        </Text>

        {/* Button to report an issue for this trip */}
        <TouchableOpacity
          className="flex-row items-center justify-center gap-2  mt-3 p-3 rounded-[24px] border border-gray-200"
          onPress={() =>
            router.push({
              pathname: "/(supporttabs)/ReportIssue",
              params: {
                tripCompletePercent,
                tripID: trip?.tripId
              },
            })}
        >
          <Feather name="alert-circle" size={16} color="#DC2626" />
          <Text className="text-center font-Poppins-Medium text-gray-700">
            Report an issue
          </Text>
        </TouchableOpacity>
      </View>


      {/* Progress ring that opens delivery or pickup details */}
      <Pressable
        onPress={() => {
          if (type) {
            router.push({
              pathname: "/ActiveDeliveryDetails",
              params: { type, isOngoing: "Yes", trip: trip.tripId },
            });
          } else {
            router.push({
              pathname: "/ActivePickupDetails" as any,
              params: { type, isOngoing: "Yes", trip: trip.tripId },
            });
          }
        }}
      >
        <Progress.Circle
          size={70}
          progress={tripCompletePercent}
          thickness={4}
          color="#2A44D4"
          unfilledColor="#D1D5DB"
          borderWidth={0}
          showsText
          formatText={() => `${Math.round(tripCompletePercent * 100)}%`}
          textStyle={{
            fontFamily: "Poppins-Medium",
            fontSize: 16,
            color: "#222222",
          }}
          strokeCap="round"
        />
      </Pressable>
    </View>
  );
};

export default OngoingTaskCard;
