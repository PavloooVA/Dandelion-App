import { Image, View } from "react-native";
import { Stack } from "expo-router";
import { OrderProvider } from "../context/OrderContext";
import '../../global.css'
import { StatusBar } from "expo-status-bar";

export default function Layout() {
  return (
    <OrderProvider>
    <StatusBar style="auto"/>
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
    </OrderProvider>
  )
}