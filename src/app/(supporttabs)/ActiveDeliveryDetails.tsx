import ShopDetailsCard from "@/components/Cards/ShopDetailsCard";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Progress from "react-native-progress";
import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";

import {
  getSkippedStops,
  getTripDetailsByID,
  TripResponse,
  TripStopResponse,
} from "@/services/tripService";
import axios from "axios";

import { updateTripStatus as updateTripStatusAPI } from "@/services/tripService";

// Screen displaying details and stops for a delivery trip
const ActiveDeliveryDetails = () => {
  const router = useRouter();

  
  const { type, isOngoing, trip } = useLocalSearchParams<{
    type: string;
    isOngoing: string;
    trip: string;
  }>();

  // Trip details
  const [tripData, setTripData] = useState<TripResponse>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Calculate completion progress across all stops
  const tripCompletePercent = tripData?.stops?.length
    ? tripData.stops.filter((stop) => stop.status === "COMPLETED").length /
    tripData.stops.length
    : 0;

  // Check if the agent has currently arrived at a stop
  const arrived =
    tripData?.stops?.find((stop) => stop.status === "ARRIVED") ?? null;

  // Remaining stops to visit (pending, arrived, or skipped)
  const [nextStopsList, setNextStopsList] = useState<TripStopResponse[]>([]);

  // Fetch trip details and update trip status when screen is focused
  useFocusEffect(
    useCallback(() => {
      let isFocused = true;

      const fetchTripData = async () => {
        setIsLoading(true);

        try {
          // 1. Fetch latest trip details
          const response = await getTripDetailsByID(trip);

          if (!isFocused) return;

          setTripData(response);

          // 2. Find pending and arrived stops
          const activeStops = response.stops.filter(
            (stop: TripStopResponse) =>
              stop.status === "PENDING" || stop.status === "ARRIVED"
          );

          setNextStopsList(activeStops);

          // 3. If active stops exist, no need to check skipped stops
          if (activeStops.length > 0) return;

          // 4. Check skipped stops
          const skippedStops = await getSkippedStops(response.tripId);

          if (!isFocused) return;

          if (skippedStops.length > 0) {
            setNextStopsList(skippedStops);

            Alert.alert(
              "Incomplete Deliveries",
              "Some stops are still pending. Please complete all stops before completing the trip.",
              [{ text: "OK" }]
            );
          } else {
            // 5. Complete trip
            await updateTripStatusAPI(response.tripId, "COMPLETED");

            if (!isFocused) return;

            console.log("Trip completed successfully");
          }
        } catch (err) {
          if (!isFocused) return;

          if (axios.isAxiosError(err)) {
            Alert.alert(
              "Error",
              err.response?.data?.message || "Try again in a few minutes."
            );
          } else {
            Alert.alert("Error", "Something went wrong.");
          }
        } finally {
          if (isFocused) {
            setIsLoading(false);
          }
        }
      };

      if (trip) {
        fetchTripData();
      }

      return () => {
        isFocused = false;
      };
    }, [trip])
  );

  const list = [1, 2, 3, 4, 5];

  // Summary card and actions rendered above the stops list
  const topComponent = (
    <>
      <LinearGradient
        style={{
          borderRadius: 24,
          marginHorizontal: 2,
          marginVertical: 20,
          padding: 12,
        }}
        colors={["#2A44D4", "#2A44D4"]}
      >
        {/* Delivery Summary */}
        <View className="flex-row justify-between items-center my-4">
          <View>
            <Text className="font-Poppins-Light text-lg text-white">
              Delivery
            </Text>

            <Text className="font-Poppins-SemiBold text-3xl text-white">
            {`TRIP-${tripData?.tripId?.substring(30, 36)}` || "N/A"}
            </Text>
          </View>

          <View>
            <Progress.Circle
              size={70}
              progress={tripCompletePercent}
              thickness={4}
              color="#ffffff"
              unfilledColor="#D1D5DB"
              borderWidth={0}
              showsText
              formatText={() =>
                `${Math.round((tripCompletePercent ?? 0) * 100)}%`
              }
              textStyle={{
                fontFamily: "Poppins-Medium",
                fontSize: 16,
                color: "#ffffff",
              }}
              strokeCap="round"
            />
          </View>
        </View>

        {/* Delivery Information */}
        <View>
          <View className="flex-row justify-between mb-2">
            <Text className="font-Poppins-Light text-lg text-white">
              Next Stop
            </Text>

            <Text className="font-Poppins-Medium text-xl text-white">
              <Text>
                {isLoading
                  ? "---"
                  : (nextStopsList[0]?.outletName ?? "All stops completed")}
              </Text>
            </Text>
          </View>

          <View className="flex-row justify-between mb-4">
            <Text className="font-Poppins-Light text-lg text-white">
              Delivery Vehicle
            </Text>

            <Text className="font-Poppins-Medium text-xl text-white">
              {isLoading ? "---" : tripData?.vehicle?.registrationNumber}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-around gap-3">
          {/* Call the assigned driver */}
          <TouchableOpacity
            className="flex-1 bg-white my-2 p-3 rounded-[24px]"
            onPress={async () => {
              try {
                const isSupported = await Linking.canOpenURL(
                  `tel:${tripData?.driver?.contactNumber}`
                );
                if (isSupported) {
                  Alert.alert(
                    "Make a Call",
                    `Do you want to call Mr.${tripData?.driver?.fullName}`,
                    [
                      {
                        text: "Cancel",
                        style: "cancel",
                      },
                      {
                        text: "Call",
                        onPress: async () =>
                          await Linking.openURL(
                            `tel:${tripData?.driver?.contactNumber}`
                          ),
                      },
                    ]
                  );
                } else {
                  alert("Phone calls are not supported on this device");
                }
              } catch (error) {
                alert("Unable to open dialer");
              }
            }}
          >
            <Text className="text-center font-Poppins-Medium">Call Driver</Text>
          </TouchableOpacity>
         
          {isOngoing == "Yes" ? (
            <>
              {/* Open checklist if arrived, otherwise view route */}
              <TouchableOpacity
                className={`flex-1 ${nextStopsList ? "bg-white" : "bg-white/50"} my-2 p-3 rounded-[24px]`}
                onPress={() => {
                  if (arrived) {
                    router.push({
                      pathname: "/(supporttabs)/DeliveryCheckList",
                      params: {
                        tripstop: JSON.stringify(arrived),
                        tripCompletePercent: tripCompletePercent,
                      },
                    });
                  } else {
                    router.push({
                      pathname: "/(supporttabs)/ViewOngoingRoute",
                      params: {
                        type: "delivery",
                        trtipStopList: JSON.stringify(nextStopsList),
                        tripCompletePercent: tripCompletePercent,
                      },
                    });
                  }
                }}
                disabled={nextStopsList.length == 0}
              >
                <Text className="text-center font-Poppins-Medium">
                  {arrived ? "View details" : "Open route"}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Preview all stop locations */}
              <TouchableOpacity
                className={`flex-1 ${nextStopsList ? "bg-white" : "bg-white/50"} my-2 p-3 rounded-[24px]`}
                onPress={() => {
                  router.push({
                    pathname: "/(supporttabs)/ViewLocations",
                    params: {
                      trtipStopList: JSON.stringify(tripData?.stops),
                      tripCompletePercent: tripCompletePercent,
                    },
                  });
                }}
              >
                <Text className="text-center font-Poppins-Medium">
                  View Locations
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Start Task / Report Issue */}
        {isOngoing === "Yes" ? (
          <TouchableOpacity
            className="flex-row items-center justify-center gap-2 bg-[white] my-2 p-3 rounded-[24px]"
            onPress={() =>
              router.push({
                pathname: "/(supporttabs)/ReportIssue",
                params: {
                  tripCompletePercent: tripCompletePercent,
                  tripID: tripData?.tripId
                },
              })
            }
          >
            <Text className="text-center font-Poppins-Medium text-[#B91C1C]">
              Report an issue
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            className="bg-white my-2 p-3 rounded-[24px]"
            onPress={async () => {
              try {
                if (tripData?.tripId) {
                  await updateTripStatusAPI(tripData.tripId, "IN_PROGRESS");
                  router.replace({
                    pathname: "/(supporttabs)/ViewOngoingRoute",
                    params: {
                      type: "delivery",
                      trtipStopList: JSON.stringify(nextStopsList),
                      tripCompletePercent: tripCompletePercent,
                    },
                  });
                } else {
                  alert("Please try again!");
                }
              } catch (err) {
                if (axios.isAxiosError(err)) {
                  if (!err.response) {
                    alert(
                      "Cannot connect to the server. Please check your internet connection or try again later."
                    );
                  } else {
                    alert(
                      err.response.data?.message || "Try again in few minutes"
                    );
                  }
                } else {
                  alert("Something went wrong.");
                }
              }
            }}
          >
            <Text className="text-center font-Poppins-Medium text-[#11692F]">
              Start Task
            </Text>
          </TouchableOpacity>
        )}
      </LinearGradient>

      {/* Shop List Heading */}
      <Text className="font-Poppins-Light text-xl my-2">
        Shop list and detail
      </Text>

      {/* Loading indicator while fetching stops */}
      {isLoading && (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator color={"#2A44D4"} />
        </View>
      )}
    </>
  );

  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      {/* Top navigation bar */}
      <View className="flex-row items-center justify-center relative my-4">
        <Pressable
          className="absolute left-0 bg-white p-2 rounded-full"
          onPress={() => router.back()}
        >
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </Pressable>

        <Text className="text-xl font-Poppins-Medium">Delivery Details</Text>
      </View>

      {/* Shop List */}
      {isLoading ? (
        <>{topComponent}</>
      ) : (
        <>
          <FlatList
            ListHeaderComponent={topComponent}
            showsVerticalScrollIndicator={false}
            data={tripData?.stops}
            keyExtractor={(item) => item.outletId || ""}
            renderItem={({ item }) => <ShopDetailsCard stop={item} />}
          />
        </>
      )}
    </SafeAreaView>
  );
};

export default ActiveDeliveryDetails;
