import { View, Text, TextInput } from 'react-native'
import React from 'react'

export default function InputProduct({
  children, 
  label, 
  inputMode = true, 
  keyType = true,

  value,
  onChangeText,
  error
  }) {
  return (
      <View className="flex-row border border-dan-blue-600 rounded-lg items-center bg-dan-blue-500 px-2 mx-12 my-2">
        {children}
        <TextInput
          className="flex-1 text-white"
          placeholderTextColor="white"
          placeholder={label}
          cursorColor={"#224c7a"}
          underlineColorAndroid={"#224c7a"}
          inputMode= {inputMode ? 'text' : 'decimal'}
          keyboardType={keyType ? 'default' : 'decimal-pad'}
          autoCapitalize='words'
          value={value}
          onChangeText={onChangeText}
        />
      </View>
  )
}