
import React, { useCallback, useEffect, useState } from 'react'
import Screen from '../../components/ScreenLayout'
import { FlatList, ScrollView, Text, View } from 'react-native'
import ConfigProduct from '../../components/ConfigProduct'
import { supabase } from '../../lib/supabase.config'
import LoadIndicator from '../../components/LoadIndicator'
import { useFocusEffect } from 'expo-router'

export default function ConfigProducts () {

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])

  const getProducts = useCallback( async () => {
    try {
      //setLoading(true)
      const { data, error } = await supabase.from('products').select('id, name, price, image');
      
      if (error) {
        console.log('Error al obtener la informacion: ', error);
        setLoading(false)
      } else {
        setProducts(data || [])
        setLoading(false)
      }
    } catch (error) { 

    }
  }, [])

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
      <View className="mb-4 pt-4 justify-center items-center">
        <Text className="font-bold text-2xl">Configuración de Productos</Text>
        <Text className="font-light italic">Oprime el producto para abrir la configuración</Text>
      </View>
      { products.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="font-bold text-dan-blue-600">¡Aun no hay productos registrados!</Text>
          <Text>Visita la pantalla "Agregar producto"</Text>
        </View>
      ) : (
        <View className="">
        <FlatList
          data={products}
          keyExtractor={product => product.id}
          renderItem={({item}) => <ConfigProduct product={item}/> }

          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 10}}
          contentContainerStyle={{ padding: 10}}
          showsVerticalScrollIndicator={false}
        />
        </View>
      ) }
    </Screen>
  )
}

