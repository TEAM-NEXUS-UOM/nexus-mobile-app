
import HistoryCard from '@/components/Cards/HistoryCard'
import Header from '@/components/Header'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  CompletedTripSummary as getTripSummaryAPI,
  CompletedTripSummaryResponse
} from "@/services/tripService";
import axios from "axios";
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

const History = () => {

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [historyList, setHistoryList] = useState<CompletedTripSummaryResponse[]>([])

  useFocusEffect(
    useCallback(() => {

      let isActive = true;

      const getSummary = async () => {
        try {
          setIsLoading(true)

          const response = await getTripSummaryAPI()

          if (isActive) {
            setHistoryList(response)
          }

        } catch (err) {

          if (!isActive) return;

          if (axios.isAxiosError(err)) {
            if (!err.response) {
              alert("Cannot connect to the server. Please check your internet connection or try again later.");
            } else {
              alert(err.response.data?.message || "Try again in few minutes");
            }
          } else {
            alert("Something went wrong.");
          }

          router.back()

        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      getSummary();

      return () => {
        isActive = false;
      }

    }, [])
  );

  return (
    <SafeAreaView className='flex-1 px-2 pb-0' edges={['top', 'left', 'right']}>
      <Header />

      {isLoading ? (
        <ActivityIndicator color={"#2A44D4"} size="large" />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={historyList}
          keyExtractor={(item) => item.tripId}
          renderItem={({ item, index }) => (
            <HistoryCard
              type={1}
              tripID={item.tripId}
              tripDate={item.tripDate}
              
            />
          )}
          ListEmptyComponent={
            <View className="items-center mt-10">
              <Text className="text-gray-500">No trip history available.</Text>
            </View>
          }
        />
      )}

    </SafeAreaView>
  )
}

export default History
