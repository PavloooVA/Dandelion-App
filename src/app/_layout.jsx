import { Image, View } from "react-native";
import { Stack, Link } from "expo-router";
import '../../global.css'

export default function Layout() {
  return (
    <View className='flex-1'>
      <Stack
      
        screenOptions={{
          headerTitle: () => (
            <Image 
              source={require('../../assets/dandelion_rectangle.png')}
              className="w-96 h-32" 
              resizeMode='contain' 
            />
          ),
          headerTitleAlign: 'center',
        }}

      />
    </View>
  )
}