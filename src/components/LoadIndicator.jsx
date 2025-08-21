import { View, ActivityIndicator } from 'react-native'
import React from 'react'

export default function LoadIndicator(color) {
  return (
    <View className='flex-1 justify-center items-center pt-8'>
      <ActivityIndicator size={80} color={color}/>
    </View>
  )
}