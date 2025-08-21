import { View, Text, ScrollView, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Screen from '../../components/ScreenLayout'
import Product from '../../components/Product'
import ViewProduct from '../../components/ViewProduct'
import { supabase } from '../../lib/supabase.config'
import LoadIndicator from '../../components/LoadIndicator'

export default function Products() {

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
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
    }

    fetchProducts()

  }, [])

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
        <FlatList
          data={products}
          keyExtractor={product => product.id}
          renderItem={({item}) => <ViewProduct product={item}/> }

          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 10}}
          contentContainerStyle={{ padding: 10}}
          showsVerticalScrollIndicator={false}
        />
      ) }
    </Screen>
  )
}