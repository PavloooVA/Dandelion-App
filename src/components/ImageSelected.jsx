import { View, Text, Image } from 'react-native'
import React from 'react'

export default function ImageSelected({uri}) {

  if (uri) {
    return (
      <View className="justify-center items-center">
        <Image source={{uri}} className="border h-48 w-48 rounded-2xl mb-15" resizeMode="cover"/>
      </View>
    )
  } else {
    return (
      <View className="items-center">
        <Image source={require('../../assets/default-image.jpg')} className="shadow-2xl shadow-dan-blue-600 h-48 w-48 rounded-2xl" resizeMode="cover"/>
      </View>
    )
  }
}