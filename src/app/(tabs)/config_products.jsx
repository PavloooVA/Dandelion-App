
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
      <View className=" justify-center items-center">
        <Text style={{ fontFamily: 'Chewy-Regular'}}>Configuracion de Productos</Text>
        <Text>Oprime el producto para abrir la configuracion</Text>
      </View>
      { products.length === 0 ? (
        <View className="flex justify-center items-center">
          <Text className="font-bold text-dan-blue-600">¡Aun no hay productos registrados!</Text>
          <Text className="font-normal text-dan-blue-600">Visita la pantalla "Agregar Producto" para agregar un nuevo producto.</Text>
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

