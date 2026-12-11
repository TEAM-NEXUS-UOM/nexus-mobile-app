import { View, Text, Pressable,TouchableOpacity,FlatList,Image,TextInput,StyleSheet } from 'react-native'
import React, { useState,useRef,useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter,useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Feather from '@expo/vector-icons/Feather'
import EvilIcons from '@expo/vector-icons/EvilIcons'



const ViewRoute = () => {
  const router = useRouter()
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { type } = useLocalSearchParams();

  const snapPoints = useMemo(() => ['15%', '50%', '90%'], []);
  const data = [1,2,3,4,5,6,7]
  return (
    <View className="flex-1">
      <MapView
  style={StyleSheet.absoluteFill}
  initialRegion={{
    latitude: 6.8982,
    longitude: 79.9270,
    latitudeDelta: 0.30,
    longitudeDelta: 0.15,
  }}
>
  {/* Starting location */}
  <Marker
    coordinate={{
      latitude: 6.7955,
      longitude: 79.9000,
    }}
    title="University of Moratuwa"
    description="Starting location"
    pinColor="green"
  />

  {/* Destination */}
  <Marker
    coordinate={{
      latitude: 7.0010,
      longitude: 79.9540,
    }}
    title="Kadawatha"
    description="Destination"
    pinColor="red"
  />

  {/* Sample route */}
  <Polyline
    coordinates={[
      { latitude: 6.7955, longitude: 79.9000 },
      { latitude: 6.8300, longitude: 79.9050 },
      { latitude: 6.8700, longitude: 79.9150 },
      { latitude: 6.9100, longitude: 79.9250 },
      { latitude: 6.9500, longitude: 79.9400 },
      { latitude: 7.0010, longitude: 79.9540 },
    ]}
    strokeColor="#2A44D4"
    strokeWidth={5}
  />
</MapView>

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
        <BottomSheetView style={{ flex: 1, padding: 15,}}>
        <View className="flex-row items-center justify-between my-2">
  <View>
    <Text className="font-Poppins-Light text-md">
      Navigating to
    </Text>
    <Text className="font-Poppins-Medium text-4xl mt-2">
      ABC Stores
    </Text>
  </View>

  <Pressable>
    <View className="w-14 h-14 bg-[#EAEEFC] rounded-full items-center justify-center">
      <Feather name="phone-call" size={24} color="black" />
    </View>
  </Pressable>
</View>
<TouchableOpacity 
onPress={()=>{
  if(type==="pickup")
  router.navigate("/(supporttabs)/PickupChecklist")
else if (type==="delivery")
  router.navigate("/(supporttabs)/DeliveryCheckList")
}}>
    <View className="bg-[#2A44D4] rounded-[24px] p-4 m-2 items-center justify-center">
    <Text className='font-Poppins-SemiBold text-xl text-white '>I've arrived at ABC Stores</Text>
    </View>
  </TouchableOpacity>
          
          <Text className='font-Poppins-Light text-md mt-3 text-base'>Next locations</Text>
          {data.map((item,index) => (

        <View key={index} className='p-4 m-2 rounded-[24px] bg-[#F6F7F9] border-2 border-[#E3E6EB]'>
          <Text className='font-Poppins-Regular text-xl '>XYZ mart</Text>
          <View className="flex-row items-center mt-2">
            <EvilIcons name="location" size={20} color="black" />

            <Text className="font-Poppins-Light text-base flex-1">
              24/14, Saman Mawatha, Kadawatha
            </Text>
          </View>
        </View>
      ))}

          
        </BottomSheetView>
      </BottomSheet>
    </View>
  )
}

export default ViewRoute;

