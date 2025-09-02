import { View, Text, Modal, Pressable } from 'react-native'
import React from 'react'
import ActionButton from './ActionButton'
import { AddImage } from './Icons'

export default function ModalAlert({children, effect, title, label, labelButton, onPress}) {
  return (
      <Modal
        visible={effect}
        animationType='fade'
        transparent={true}
      >
        <View className='flex-1 justify-center items-center bg-black/20'>
          <View className='mx-10 bg-white rounded-lg p-8 items-center shadow-black elevation'>
            <Text className='text-2xl font-bold text-dan-blue-600'>{title}</Text>
            <Text className='py-3 text-center font-normal text-dan-blue-500'>{label}</Text>
              {children}
            <View className="pt-3">
              <ActionButton label={labelButton} bgColor={'dan-blue-600'} primary={true} onPress={onPress}/>
            </View>
          </View>
        </View>
      </Modal>
  )
}