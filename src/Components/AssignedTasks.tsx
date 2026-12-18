import { View, Text } from 'react-native'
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
    

    



  </View>
  )
}

export default AssignedTasks