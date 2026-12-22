import { View, Text, Pressable,TouchableOpacity,FlatList,Image,TextInput,StyleSheet, ActivityIndicator } from 'react-native'
import React, { useState,useRef,useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter,useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Feather from '@expo/vector-icons/Feather'
import EvilIcons from '@expo/vector-icons/EvilIcons'
import { TripResponse, TripStopResponse, updateTripStopStatus } from '@/services/tripService';
import axios from 'axios';

import makeACall from '../../../utils/phoneCallComponent';



const ViewLocations = () => {
  const router = useRouter()
  const bottomSheetRef = useRef<BottomSheet>(null);
  const {trtipStopList,tripCompletePrecen } = useLocalSearchParams();
  const stopList: TripStopResponse[] = JSON.parse(trtipStopList as string);

  

  const snapPoints = useMemo(() => ['15%', '50%', '90%'], []);
  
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



    {stopList.map((stop)=>
        <Marker
        key={stop.tripStopId}
        coordinate={{
          latitude: stop.latitude,
          longitude:  stop.longitude,
        }}
        title={stop.outletName}
        pinColor="red"
      />

    )}
 
  <Marker
    coordinate={{
      latitude: 7.0010,
      longitude: 79.9540,
    }}
    title="Kadawatha"
    description="Start"
    pinColor="green"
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


          
          <Text className='font-Poppins-Light text-md mt-2 text-base'>Today locations</Text>
          {stopList.map((item,index) => (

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

export default ViewLocations;

