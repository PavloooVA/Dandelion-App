
import { useCallback, useState } from 'react'
import { FlatList,  Text, View } from 'react-native'
import { useFocusEffect } from 'expo-router'
import Screen from '../../components/ScreenLayout'
import ConfigProduct from '../../components/ConfigProduct'
import LoadIndicator from '../../components/LoadIndicator'
import { supabase } from '../../lib/supabase.config'

export default function ConfigProducts () {

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])

  const getProducts = useCallback( async () => {
    try {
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
    return ( <Screen><LoadIndicator color={'#224c7a'}/></Screen> )
  }


  return (
    <Screen>
      <View className="mb-4 pt-4 justify-center items-center">
        <Text className="font-bold text-2xl">Configuración de Productos</Text>
        <Text className="pt-2 text-base">Presiona el producto para abrir la configuración</Text>
      </View>
      { products.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="font-bold text-dan-blue-600">¡Aun no hay productos registrados!</Text>
          <Text>Visita la pantalla "Agregar producto"</Text>
        </View>
      ) : (
        <View className="flex-1">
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

