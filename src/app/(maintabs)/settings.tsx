import { View, Text, Button, Pressable } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'


const settings = () => {

  const router = useRouter()
  return (
    <SafeAreaView className='flex-1 px-2 pb-0' edges={['top', 'left', 'right']}>
      <Pressable onPress={()=>router.navigate("/(wauth)/welcomePage")}><Text>Click</Text></Pressable>
    </SafeAreaView>
  )
}

export default settings