import { View, Text } from "react-native";
import { Images } from "@/assets/assets";
import LottieView from "lottie-react-native";
import React from "react";
import AssignedTaskCard from "./Cards/AssignedTaskCard";
import { TripResponse } from "@/services/tripService";

interface Prop {
  tripList: TripResponse[];
}

// Section displaying today's assigned trips or an empty state
const AssignedTasks = ({ tripList }: Prop) => {
  return (
    <View className="mt-2">
      <Text className="m-2 font-Poppins-Medium text-xl">
        Tasks assigned for today
      </Text>

      {/* List of assigned task cards */}
      {tripList.map((trip) => (
        <AssignedTaskCard type={1} key={trip.tripId} trip={trip} />
      ))}

      {/* Empty state when no tasks are assigned */}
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
          <Text className="font-Poppins-Light text-md">No Assigned tasks!</Text>
        </View>
      )}
    </View>
  );
};

export default AssignedTasks;
