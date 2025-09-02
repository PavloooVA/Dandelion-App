import { View, Text, ScrollView, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Screen from '../../components/ScreenLayout'
import ViewProduct from '../../components/ViewProduct'
import { supabase } from '../../lib/supabase.config'
import LoadIndicator from '../../components/LoadIndicator'
import { useFocusEffect } from 'expo-router'
import OrderBar from '../../components/OrderBar'
import { useOrderState } from '../../hooks/useOrderState'

export default function Products() {

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])
  const orderState = useOrderState()

  const getProducts = useCallback(async () => {
    try {
      //setLoading(true)
      const { data, error } = await supabase.from('products').select('id, name, cost, image');

      if (error) {
        console.log('Error al obtener la informacion: ', error);
        setLoading(false)
      } else {
        setProducts(data || [])
        setLoading(false)
      }
    } catch (error) {
        
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      getProducts()
    }, [getProducts])
  )

  if (loading) {
    return ( <LoadIndicator color={'#224c7a'}/> )
  }

  return (
    <Screen>
      { products.length === 0 ? (
        <View className="flex justify-between items-center">
          <Text className="font-bold text-dan-blue-600">¡Aun no hay productos registrados!</Text>
          <Text className="font-normal text-dan-blue-600">Visita la pantalla "Agregar Producto" para agregar un nuevo producto.</Text>
        </View>
      ) : (
      <View className="flex-1">
        <FlatList
          data={products}
          keyExtractor={product => product.id.toString()}
          renderItem={({item}) => <ViewProduct product={item} onQuantityChange={orderState.addToOrder} resetQuantity={orderState.resetQuantity}/>  }

          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 10}}
          contentContainerStyle={{ padding: 10}}
          showsVerticalScrollIndicator={false}
        />
        <OrderBar orderState={orderState}/>
        </View>
      ) }
    </Screen>
  )
}