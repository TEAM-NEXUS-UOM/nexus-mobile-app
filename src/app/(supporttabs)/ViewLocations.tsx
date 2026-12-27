import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import React, { useRef, useMemo, useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import MapView, { Marker } from "react-native-maps";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { TripStopResponse } from "@/services/tripService";
import { getCurrentLocation } from "../../../utils/locations";

// Screen displaying all trip stop locations on a map and bottom sheet
const ViewLocations = () => {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { trtipStopList } = useLocalSearchParams();
  // Parse trip stops passed via route params
  const stopList: TripStopResponse[] = JSON.parse(trtipStopList as string);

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

  // Heights the bottom sheet can snap to
  const snapPoints = useMemo(() => ["15%", "50%", "90%"], []);

  return (
    <View className="flex-1">
      {/* Full-screen map with stop markers */}
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: 6.8982,
          longitude: 79.927,
          latitudeDelta: 0.3,
          longitudeDelta: 0.15,
        }}
      >
        {/* Markers for each stop */}
        {stopList.map((stop) => (
          <Marker
            key={stop.tripStopId}
            coordinate={{
              latitude: stop.latitude ?? 0,
              longitude: stop.longitude ?? 0,
            }}
            title={stop.outletName}
            pinColor="red"
          />
        ))}

        {/* Starting point marker */}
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
        edges={["top", "left", "right"]}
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

          <Text className="text-xl font-Poppins-Medium text-white">
            View Route
          </Text>
        </View>
      </SafeAreaView>

      {/* Bottom sheet listing today's stop locations */}
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={1}
        onChange={(index) => {
          console.log("onChange", index);
        }}
        onClose={() => {
          console.log("closed");
        }}
      >
        <BottomSheetView style={{ flex: 1, padding: 15 }}>
          <Text className="font-Poppins-Light text-md mt-2 text-base">
            Today locations
          </Text>
          {stopList.map((item, index) => (
            <View
              key={index}
              className="p-4 m-2 rounded-[24px] bg-[#F6F7F9] border-2 border-[#E3E6EB]"
            >
              <Text className="font-Poppins-Regular text-xl ">
                {item.outletName}
              </Text>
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
  );
};

export default ViewLocations;
