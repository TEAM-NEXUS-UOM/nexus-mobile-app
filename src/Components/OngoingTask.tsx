import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import OngoingTaskCard from "./Cards/OngoingTaskCard";
import { TripResponse } from "@/services/tripService";
import LottieView from "lottie-react-native";
import { Images } from "@/assets/assets";

interface props {
  tripList: TripResponse[];
}

const OngoingTask = ({ tripList }: props) => {
  return (
    <View className="mt-3">
      <Text className="mx-2 font-Poppins-Medium text-xl my-2">
        Ongoin Tasks
      </Text>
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
      
      {tripList.map((trip) => (
        <OngoingTaskCard type={1} Id={trip.tripId} key={trip.tripId} />
      ))}
    </View>
  );
};

export default OngoingTask;
