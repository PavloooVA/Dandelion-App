import { Tabs } from 'expo-router'
import { AddProductIcon, ConfigProductIcon, StoreIcon } from '../../components/Icons'

export default function TabsLayout() {
  return (
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: 'white'},
          tabBarActiveTintColor: '#224c7a',
        }}
      >
        <Tabs.Screen
          name='products'
          options={{
            title: "Productos",
            tabBarIcon: ({color}) => <StoreIcon color={color}/>
          }}
        />
        <Tabs.Screen
          name='create_products'
          options={{
            title: "Agregar Producto",
            tabBarIcon: ({color}) => <AddProductIcon color={color}/>
          }}
        />
        <Tabs.Screen
          name='config_products'
          options={{
            title: "Editar Productos",
            tabBarIcon: ({color}) => <ConfigProductIcon color={color}/>
          }}
        />
      </Tabs>
  )
}