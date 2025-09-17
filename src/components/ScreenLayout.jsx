import { View } from 'react-native'

export default function Screen({children}) {
  return (
    <View className="flex-1 bg-dan-blue-400 p-3">{children}</View>
  )
}