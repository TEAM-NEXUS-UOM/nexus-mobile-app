
import { View, Text, TouchableOpacity, Pressable,Linking,Alert } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather'
import EvilIcons from '@expo/vector-icons/EvilIcons'
import { useRouter } from 'expo-router'
import { TripStopResponse } from '@/services/tripService'
import makeACall from '../../../utils/phoneCallComponent'

interface Props{
  stop:TripStopResponse
}

// Card displaying a delivery stop's shop info and quick actions
const ShopDetailsCard = ({stop}:Props) => {
  const router = useRouter()

  return (
    <View className="bg-white rounded-[20px] p-5 mt-4 items-start border-2 border-[#E3E6EB]">

      <View className="flex-row justify-between items-center mb-3 w-full">

        {/* Shop name and address */}
        <View className="flex-1">
          <Text className="font-Poppins-SemiBold text-2xl">
            {stop.outletName}
          </Text>

          <View className="flex-row items-center mt-2">
            <EvilIcons name="location" size={20} color="black" />

            <Text className="font-Poppins-Light text-base flex-1">
              {stop.address}
            </Text>
          </View>
        </View>

        {/* Call shop contact */}
        <Pressable 
        onPress={async()=>{

          try {
            await makeACall(stop.outletName?? "Unknown Driver", stop.contactNumber ?? "Unknown Number")
          } catch (error) {
            alert("Unable to open dialer");
          }
        }}>
          <View className="w-14 h-14 bg-[#F6F7F9] rounded-full items-center justify-center">
            <Feather name="phone-call" size={24} color="black" />
          </View>
        </Pressable>

      </View>

      {/* Open product list for this stop */}
      <TouchableOpacity
        className="bg-[#EAEEFC] my-2 p-4 rounded-[24px] w-full"
        onPress={() => router.push({pathname:'/ProductDetails',
          params:{productDetails:JSON.stringify(stop.items)}
        })}
      >
        <Text className="text-center font-Poppins-Medium text-[#1F33AE]">
          View product details
        </Text>
      </TouchableOpacity>

    </View>
  )
}

export default ShopDetailsCard
