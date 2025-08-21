import { View, Text, Modal } from 'react-native'
import React from 'react'
import { AlertIcon } from './Icons'
import ActionButton from './ActionButton'

export default function ModalAction({effect, title, label, labelPrimaryButton, labelSecondaryButton, primaryAction, secondaryAction}) {
  return (
      <Modal
        visible={effect}
        animationType='fade'
        transparent={true}
      >
        <View className='flex-1 justify-center items-center bg-black/20'>
          <View className='mx-10 bg-white rounded-lg p-8 shadow-black'>
            <View className="items-center">
            <AlertIcon color={'#EBC62A'} size={50} className="pb-2"/>
            <Text className='text-2xl font-bold text-dan-blue-600'>{title}</Text>
            <Text className='py-3 text-center font-normal text-dan-blue-500'>{label}</Text>
            </View>
            <View className="flex-row justify-around items-center">
              <ActionButton label={labelPrimaryButton} bgColor={'dan-blue-500'} primary={false} onPress={primaryAction}/>
              <ActionButton label={labelSecondaryButton} bgColor={'dan-blue-600'} primary={true} onPress={secondaryAction}/>
            </View>
          </View>
        </View>
      </Modal>
  )
}