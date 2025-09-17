import { View, Text, Pressable } from 'react-native'

export default function ActionButton({children, label, bgColor, primary = true, onPress, disabled = false}) {

  return (
    <View className="items-center">
      <Pressable
         className={`flex-row p-3 rounded-lg justify-center items-center ${ disabled ? 'opacity-80' : ''}
          ${ primary ? `active:opacity-80 bg-${bgColor}` : `active:opacity-50 border-2 border-${bgColor}`} `}
          onPress={onPress}
          disabled={disabled}
      >
        {children}
        {label && <Text className={`text-center ${primary ? 'text-white' : `text-${bgColor}` } `}>{label}</Text>}
      </Pressable>
    </View>
  )
}