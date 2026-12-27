import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import OngoingTaskCard from "./Cards/OngoingTaskCard";
import { TripResponse } from "@/services/tripService";
import LottieView from "lottie-react-native";
import { Images } from "@/assets/assets";

interface Props {
  tripList: TripResponse[];
}

// Section displaying ongoing trips or an empty state
const OngoingTask = ({ tripList }: Props) => {
  return (
    <View className="mt-3">
      <Text className="mx-2 font-Poppins-Medium text-xl my-2">
        Ongoing Tasks
      </Text>
      {/* Empty state when no tasks are in progress */}
      {tripList.length === 0 && (
  <View className="items-center justify-center w-full h-48">
    <LottieView
      source={Images.emptyBox}
      autoPlay
      loop
      resizeMode="contain"
      style={{
        width: 100,
        height: 100,
      }}
    />
    <Text className="font-Poppins-Light text-md">No Ongoing tasks!</Text>
  </View>
)}
      
      {/* List of ongoing task cards */}
      {tripList.map((trip) => (
        <OngoingTaskCard type={1} key={trip.tripId} trip={trip} />
      ))}
    </View>
  );
};

export default OngoingTask;
