import { View, Text } from 'react-native'
import { Images } from "@/assets/assets";// Adjust the path based on your project structure
import LottieView from 'lottie-react-native'
import React from 'react'
import AssignedTaskCard from './Cards/AssignedTaskCard'
import { TripResponse } from '@/services/tripService'

interface prop{
  tripList:TripResponse[]
}

const AssignedTasks = ({tripList}:prop) => {
  return (
    <View className='mt-2'>
    <Text className='m-2 font-Poppins-Medium text-xl'>Tasks assigned for today</Text>

    {tripList.map((trip)=>
    <AssignedTaskCard type={1} Id={trip.tripId} key={trip.tripId}/>
    )}
    

     {tripList.length === 0 && (
      <View className="items-center justify-center w-full h-48">
        <LottieView
          source={Images.emptyBox}
          autoPlay
          loop
          resizeMode="contain"
          style={{
            width: 100,
            height: 100,
          }}
        />
        <Text className="font-Poppins-Light text-md">No Ongoing tasks!</Text>
      </View>
    )}

    



  </View>
  )
}

export default AssignedTasks