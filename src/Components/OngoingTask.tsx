import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'
import OngoingTaskCard from './Cards/OngoingTaskCard'
import { TripResponse } from '@/services/tripService'

interface props{
  tripList:TripResponse[]
}


const OngoingTask = ({tripList}:props) => {
  return (
          <View className='mt-3'>
            <Text className='mx-2 font-Poppins-Medium text-xl my-2'>Ongoin Tasks</Text>
     
     {tripList.map((trip)=>
      <OngoingTaskCard type={1} Id={trip.tripId} key={trip.tripId}/>
     )}
           
            
    
    
    
          </View>
    
  )
}

export default OngoingTask