import { ActivityIndicator, Text, View } from "react-native";

import { useCallback, useMemo, useRef, useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context";

import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import { StatusBar } from "expo-status-bar";

import AssignedTasks from "@/components/AssignedTasks";
import CheckInCard3 from "@/components/CheckInCard";
import CheckInCard4 from "@/components/AgentDetailsOnHomepage";
import Header2 from "@/components/Header_V2";
import HeaderBackground from "@/components/HeaderBackground";
import OngoingTask from "@/components/OngoingTask";

import { getTodayTrip as getTodayTripAPI, TripResponse } from "@/services/tripService";
import axios from "axios";

// Home screen showing agent info and today's trips
const index = () => {
  const router = useRouter();

  
  const bottomSheetRef = useRef<BottomSheet>(null);

  // Heights the bottom sheet can snap to
  const snapPoints = useMemo(() => ["60%", "80%"], []);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  // list for ongoing trips
  const [ongoingTrip, setOngoinTrip] = useState<TripResponse[]>([]);
  // list for assigned trip
  const [assignedTrip, setAssignedTrip] = useState<TripResponse[]>([]);

  // Separate trips got from API call into ongoing and planned
  const divideTrips = (todayTrips: TripResponse[]) => {
    const ongoing = todayTrips.filter(
      (trip) => trip.status === "IN_PROGRESS"
    );
    // for ongoing only consider trips with IN_PROGRESS status

    const assigned = todayTrips.filter(
      (trip) => trip.status === "PLANNED"
    );
    // for ongoing only consider trips with IN_PROGRESS status

    setOngoinTrip(ongoing);
    setAssignedTrip(assigned);
  };


  // Fetch trips 
  useFocusEffect(
    useCallback(() => {
      
      let isActive = true;

      const fetchTrips = async () => {
        try {
          const response = await getTodayTripAPI();

          console.log("Trip checked")
          if (isActive) {
            divideTrips(response);
          }
        } catch (err) {
          if (!isActive) return;
          if (axios.isAxiosError(err)) {
            if (!err.response) {
              alert(
                "Cannot connect to the server. Please check your internet connection or try again later."
              );
            } else {
              alert(err.response.data?.message || "Try again in few minutes");
            }
          } else {
            alert("Something went wrong.");
          }
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      fetchTrips();

      // Ignore state updates if screen loses focus
      return () => {
        isActive = false;
      };
    }, [])
  );


  return (
    <View className="flex-1 bg-[#2A44D4]">
      <StatusBar style="light" />
      <HeaderBackground />

      {/* Header Section */}
      <SafeAreaView
        className="px-4"
        edges={["top", "left", "right"]}
        pointerEvents="box-none"
      >
        <Header2 />
        <CheckInCard4 />
      </SafeAreaView>
 
      {/* Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={0}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        backgroundStyle={{
          backgroundColor: "#F6F7F9",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        }}

      >
        {/* Scrollable Content */}
        <BottomSheetScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            padding: 10,
            paddingBottom: 50,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Check-in card */}
          <CheckInCard3 />

          {/* Loading indicators or trip task lists */}
          {isLoading ? (
            <View className="mt-2">
              <Text className='mx-2 font-Poppins-Medium text-xl my-4'>Ongoing Tasks</Text>
              <View className="items-center justify-center my-5">

                <ActivityIndicator color={"#2A44D4"} />


              </View>


              <Text className='mx-2 font-Poppins-Medium text-xl my-4'>Tasks assigned for today</Text>
              <View className="items-center justify-center my-5">

                <ActivityIndicator color={"#2A44D4"} />

              </View>
            </View>
          ) : (
            <>
              <OngoingTask tripList={ongoingTrip} />

              <AssignedTasks tripList={assignedTrip} />
            </>
          )}
        </BottomSheetScrollView>
      </BottomSheet>
    </View>
  );
};

export default index;
