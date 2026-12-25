import { View, ActivityIndicator,Text } from "react-native";

import { useEffect, useMemo, useRef, useState ,useCallback} from "react";

import { SafeAreaView } from "react-native-safe-area-context";

import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import { StatusBar } from "expo-status-bar";

import AssignedTasks from "@/Components/AssignedTasks";
import CheckInCard3 from "@/Components/CheckInCard_V3";
import CheckInCard4 from "@/Components/CheckInCard_V4";
import Header2 from "@/Components/Header_V2";
import HeaderBackground from "@/Components/HeaderBackground";
import OngoingTask from "@/Components/OngoingTask";

import { getTodayTrip as getTodayTripAPI, TripResponse } from "@/services/tripService";
import axios from "axios";
import LottieView from "lottie-react-native";
import { Images } from "@/assets/assets";

const settings = () => {
  const router = useRouter();

  const bottomSheetRef = useRef<BottomSheet>(null);

  const { type } = useLocalSearchParams();

  const snapPoints = useMemo(() => ["60%", "80%"], []);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [ongoinTrip, setOngoinTrip] = useState<TripResponse[]>([]);
  const [assignedTrip, setAssignedTrip] = useState<TripResponse[]>([]);

  const divideTrips = (todayTrips: TripResponse[]) => {
    const ongoing = todayTrips.filter(
      (trip) => trip.status === "IN_PROGRESS"
    );
  
    const assigned = todayTrips.filter(
      (trip) => trip.status === "PLANNED"
    );
  
    setOngoinTrip(ongoing);
    setAssignedTrip(assigned);
  };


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
          <CheckInCard3 />

          {isLoading ? (
            <View className="mt-2">
              <Text className='mx-2 font-Poppins-Medium text-xl my-4'>Ongoin Tasks</Text>
              <View className="items-center justify-center my-5">
             
                <ActivityIndicator color={"#2A44D4"}/>

                {/* <LottieView
                        source={Images.loading}
                        autoPlay
                        loop
                        resizeMode="contain"
                        style={{
                          width: "40%",
                          height: "40%",
                        }}
                      /> */}
                
              </View>


              <Text className='mx-2 font-Poppins-Medium text-xl my-4'>Tasks assigned for today</Text>
              <View className="items-center justify-center my-5">
             
             <ActivityIndicator color={"#2A44D4"}/>
             
           </View>
            </View>
          ) : (
            <>
              <OngoingTask tripList={ongoinTrip} />

              <AssignedTasks  tripList={assignedTrip}/>
            </>
          )}
        </BottomSheetScrollView>
      </BottomSheet>
    </View>
  );
};

export default settings;
