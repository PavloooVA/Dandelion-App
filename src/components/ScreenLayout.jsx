import { View, Text } from 'react-native'
import React from 'react'

export default function Screen({children}) {
  return (
    <View className="flex-1 bg-dan-blue-400 p-3">{children}</View>
  )
}