import { View, Text, Pressable, TouchableOpacity, StyleSheet, ActivityIndicator,Alert } from 'react-native'
import React, { useState, useRef, useMemo, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import MapView, { Marker } from 'react-native-maps';
import Feather from '@expo/vector-icons/Feather'
import EvilIcons from '@expo/vector-icons/EvilIcons'
import { TripStopResponse, updateTripStopStatus } from '@/services/tripService';
import axios from 'axios';
import { getCurrentLocation } from "../../../utils/locations";
import makeACall from '../../../utils/phoneCallComponent';



// Screen displaying the active route map and upcoming stops
const ViewOngoingRoute = () => {
  const router = useRouter()
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { type, trtipStopList, tripCompletePercent } = useLocalSearchParams();

  // Parse remaining stops passed via route params
  const stopList: TripStopResponse[] = JSON.parse(trtipStopList as string);

  const [isLoading, setIsLoading] = useState<boolean>()

  // Heights the bottom sheet can snap to
  const snapPoints = useMemo(() => ['15%', '50%', '90%'], []);


   const [coordinate, setCoordinate] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  useEffect(() => {
    const getLocation = async () => {
      try {
        const location = await getCurrentLocation();
        setCoordinate({
          latitude: location.latitude,
          longitude: location.longitude,
        });
      } catch (err) {
        Alert.alert("Error", "Failed to get current location");
        router.back();
      }
    };
    getLocation();
  }, []);

  
  return (
    <View className="flex-1">
      {/* Full-screen route map */}
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: 6.8982,
          longitude: 79.9270,
          latitudeDelta: 0.30,
          longitudeDelta: 0.15,
        }}
      >
        {/* shop location */}
        <Marker
          coordinate={{
            latitude: stopList[0].latitude ?? 0,
            longitude: stopList[0].longitude??0,
          }}
          title={stopList[0].outletName}
        
          pinColor="red"
        />

        {/* staritng point */}
        <Marker
          coordinate={{
            latitude: coordinate?.latitude || 0,
            longitude: coordinate?.longitude || 0,
          }}
          title="You are here"
          pinColor="green"
        />


      </MapView>

      {/* Floating top navigation bar */}
      <SafeAreaView
        className="px-4"
        edges={['top', 'left', 'right']}
        pointerEvents="box-none"
      >
        <View
          className="flex-row items-center justify-center relative my-4"
          pointerEvents="box-none"
        >
          <Pressable
            className="absolute left-0 bg-white p-2 rounded-full"
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back" size={24} color="black" />
          </Pressable>

          <Text className="text-xl font-Poppins-Medium text-white">View Route</Text>
        </View>
      </SafeAreaView>

      {/* Bottom sheet with current destination and upcoming stops */}
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={1}
        onChange={index => {
          console.log('onChange', index);
        }}
        onClose={() => {
          console.log('closed');
        }}
      >
        <BottomSheetView style={{ flex: 1, padding: 15, }}>
          {/* Current destination info and call button */}
          <View className="flex-row items-center justify-between my-2">
            <View>
              <Text className="font-Poppins-Light text-md">
                Navigating to
              </Text>
              <Text className="font-Poppins-Medium text-4xl mt-2">
                {stopList[0].outletName}
              </Text>
            </View>

            <Pressable onPress={async () => {
              try {
                await makeACall(stopList[0].outletName ?? "Unknown Driver", stopList[0].contactNumber ?? "Unknown Number")
              } catch (error) {
                alert("Unable to open dialer");
              }

            }}>
              <View className="w-14 h-14 bg-[#EAEEFC] rounded-full items-center justify-center">
                <Feather name="phone-call" size={24} color="black" />
              </View>
            </Pressable>
          </View>
          {/* Mark arrival at the current stop and navigate to checklist */}
          <TouchableOpacity
            onPress={async () => {
              if (type === "pickup")
                router.navigate("/(supporttabs)/PickupChecklist")
              else if (type === "delivery")
                try {
                  setIsLoading(true)
                  if (stopList[0].tripId && stopList[0]?.tripStopId) {
                    const response = await updateTripStopStatus(stopList[0].tripId, stopList[0].tripStopId, "ARRIVED", null);
                  } else {
                    alert("Trip ID or Trip Stop ID is missing.");
                  }
                  router.push({

                    pathname: "/(supporttabs)/DeliveryCheckList",
                    params: {
                      tripstop: JSON.stringify(stopList[0]),
                      tripCompletePercent: tripCompletePercent,
                    },
                  });
                }
                catch (err) {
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
                  setIsLoading(false);

                }


            }}>
            <View className="flex-row gap-3 bg-[#2A44D4] rounded-[24px] p-4 m-2 items-center justify-center">
              {isLoading && <ActivityIndicator color={'white'} />}
              <Text className='font-Poppins-SemiBold text-xl text-white '>I've arrived at {stopList[0].outletName}</Text>
            </View>
          </TouchableOpacity>

          {/* Upcoming stops after the current one */}
          <Text className='font-Poppins-Light text-md mt-3 text-base'>Next locations</Text>
          {stopList.slice(1).map((item, index) => (

            <View key={index} className='p-4 m-2 rounded-[24px] bg-[#F6F7F9] border-2 border-[#E3E6EB]'>
              <Text className='font-Poppins-Regular text-xl '>{item.outletName}</Text>
              <View className="flex-row items-center mt-2">
                <EvilIcons name="location" size={20} color="black" />

                <Text className="font-Poppins-Light text-base flex-1">
                  {item.address}
                </Text>
              </View>
            </View>
          ))}


        </BottomSheetView>
      </BottomSheet>
    </View>
  )
}

export default ViewOngoingRoute;

