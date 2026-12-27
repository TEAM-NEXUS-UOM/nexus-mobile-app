import OrderProductCard from "@/components/Cards/OrderProductCard";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Screen for recording the next order's product details
const RecordNextDetails = () => {
  const router = useRouter();
  const list = [1, 2, 3, 4, 5, 6, 7, 8];

  // Search bar rendered above the product list
  const searchComponent = (
    <>
      <View className="flex-row bg-white p-4 rounded-[14px] my-4 border-2 border-[#E3E6EB] items-center">
        <EvilIcons name="search" size={24} color="black" />

        <TextInput
          className="flex-1 ml-2 font-Poppins-Medium"
          placeholderTextColor="#000000"
          placeholder="Search Product"
        />
      </View>
    </>
  );
  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      {/* Top navigation bar */}
      <View className="flex-row items-center justify-center relative mb-2">
        <Pressable
          className="absolute left-0 bg-white p-2 rounded-full"
          onPress={() => router.back()}
        >
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </Pressable>

        <Text className="text-xl font-Poppins-Medium">ABC Stores</Text>
      </View>

      {/* Order product list */}
      <FlatList
        ListHeaderComponent={searchComponent}
        showsVerticalScrollIndicator={false}
        data={list}
        renderItem={({ index }) => <OrderProductCard />}
      />
      {/* Complete order button */}
      <TouchableOpacity
        onPress={() => {
          router.back();
        }}
      >
        <View className="bg-[#15803D] rounded-[24px] p-4 m-1 items-center justify-center">
          <Text className="font-Poppins-SemiBold text-xl text-white ">
            Order Complete
          </Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default RecordNextDetails;
