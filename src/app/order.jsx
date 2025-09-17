import { useState, useEffect } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import Screen from '../components/ScreenLayout'
import ModalAlert from '../components/ModalAlert'
import { AlertIcon, DollarIcon, DoneIcon } from '../components/Icons'
import LoadIndicator from '../components/LoadIndicator'
import saveOrderToCSV from '../lib/toCsv'
import { useOrderState } from '../context/OrderContext'
import InputProduct from '../components/InputProduct'
import { Controller, useForm } from 'react-hook-form'

export default function OrderScreen() {
  const router = useRouter()
  const params = useLocalSearchParams()
  const [showModal, setShowModal] = useState(false)
  const orderState = useOrderState()
  const [modal, setModal] = useState({
    title: '',
    message: '',
    type: 'success'
  })

  const {
    control,
    handleSubmit,
    reset
  } = useForm({
    defaultValues: {
      extras: 0
    }
  })
  
  const [orderItems, setOrderItems] = useState([])
  const [total, setTotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const modalContent = (title, message, type) => {
    setModal({
      title: title,
      message: message,
      type: type
    })
  }

  useEffect(() => {
    if (params.orderData && !loaded) {
      try {
        const items = JSON.parse(params.orderData)
        setOrderItems(items)
        setTotal(parseFloat(params.total || '0'))
        setItemCount(parseInt(params.itemCount || '0'))
        setLoaded(true)
      } catch (error) {
        console.log('Error parsing order data:', error)
        setOrderItems([])
        setLoaded(true)
      }
    }
  }, [params.orderData, loaded])


  const confirmOrder = async(extras) => {
    try {
      const extrasAmount = parseFloat(extras.extras || 0)
      const finalTotal = parseFloat(total) + extrasAmount
      const saved = await saveOrderToCSV(orderItems, finalTotal, extrasAmount)

      if (saved) {
        modalContent('ARCHIVO GUARDADO', 'El archivo se ha guardado en la ubicacion seleccionada', 'success')
        setShowModal(!showModal)
      }
    } catch (error) {
      modalContent('ERROR AL GUARDAR ARCHIVO', 'Ocurrio un error inesperado', 'error')
    }
  }

  const navigateProducts = () => {
    setShowModal(!showModal)
    reset()
    orderState.clearOrder()
    router.back('/(tabs)')
  } 

  if (!loaded) {
    return ( <LoadIndicator color={'#224c7a'}/> )
  }

  return (
    <Screen>
      {orderItems.length === 0 ? (
        <View className="flex-1 justify-center items-center px-8">
          <Text className="text-2xl font-bold text-dan-blue-600 text-center mb-4">
            No hay datos de orden
          </Text>
          <Text className="text-gray-600 text-center mb-8">
            Regresa a productos y agrega algunos artículos a tu orden
          </Text>
          <Pressable 
            className="bg-dan-blue-600 px-6 py-3 rounded-lg active:opacity-80"
            onPress={() => router.push('/(tabs)/products')}
          >
            <Text className="text-white font-bold text-center">Ver Productos</Text>
          </Pressable>
        </View>
      ) : (
        <View className="flex-1">
          <View className="bg-dan-blue-600 p-4 m-4 rounded-lg shadow-sm">
            <Text className="text-xl font-bold text-white text-center">
              Orden del {new Date().toLocaleDateString('es-ES')}
            </Text>
            <Text className="text-white text-center mt-1">
              {itemCount} producto{itemCount !== 1 ? 's' : ''} seleccionado{itemCount !== 1 ? 's' : ''}
            </Text>
          </View>

          <ScrollView className="flex-1 mx-4" showsVerticalScrollIndicator={false}>

            <View className='bg-white items-center my-4 py-2 rounded-md'>
              <Text className='font-bold text-gray-700'>Extras (Opcional)</Text>
              <Controller
                control={control}
                name='extras'
                render={({ field: {onChange, value = 0} }) => (
                  <InputProduct
                      label={' 00.00'}
                      inputMode={false} 
                      keyType={false}
                      value={value}
                      onChangeText={onChange}
                  >
                    <DollarIcon color={"#224c7a"} size={24} className="p-2"/>
                  </InputProduct>
                )}
              />

            </View>

            <View className="bg-white rounded-lg shadow-sm overflow-hidden">

              <View className="bg-gray-100 p-3">
                <View className="flex-row">
                  <Text className="font-bold text-gray-700 flex-1">Producto</Text>
                  <Text className="font-bold text-gray-700 w-16 text-center">Cant.</Text>
                  <Text className="font-bold text-gray-700 w-20 text-center">Precio</Text>
                  <Text className="font-bold text-gray-700 w-24 text-right">Subtotal</Text>
                </View>
              </View>

              {orderItems.map((item, index) => (
                <View 
                  key={`order-item-${item.id}-${index}`}
                  className={`p-3 border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <View className="flex-row items-center">
                    <Text className="text-dan-blue-600 font-medium flex-1" numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text className="text-gray-700 w-16 text-center">
                      {item.quantity}
                    </Text>
                    <Text className="text-gray-700 w-20 text-center">
                      ${item.price?.toFixed(2) || '0.00'}
                    </Text>
                    <Text className="text-dan-blue-600 font-semibold w-24 text-right">
                      ${((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                    </Text>
                  </View>
                </View>
              ))}

              <View className="bg-dan-blue-600 p-4">
                <View className="flex-row justify-between items-center">
                  <Text className="text-white font-bold text-lg">EXTRAS:</Text>
                  <Controller
                    control={control}
                    name='extras' 
                    render={({field: {value = 0}}) => (
                      <Text className="text-white font-bold text-2xl">
                        ${parseFloat(value || 0).toFixed(2)}
                      </Text>
                    )}
                  />
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-white font-bold text-lg">TOTAL:</Text>
                  <Controller
                    control={control}
                    name='extras' 
                    render={({field: {value = 0}}) => (
                      <Text className="text-white font-bold text-2xl">
                        ${(parseFloat(total) + parseFloat(value || 0)).toFixed(2)}
                      </Text>
                    )}
                  />
                </View>
              </View>
            </View>



            <View className="p-4 mt-6 bg-white rounded-xl border-gray-200">
              <Pressable 
                className="bg-dan-blue-600 p-4 rounded-lg active:opacity-80"
                onPress={handleSubmit(confirmOrder)}
              >
                <Text className="text-white font-bold text-center text-lg">
                  Confirmar Orden
                </Text>
              </Pressable>
            </View>
          </ScrollView>
          <ModalAlert
            effect={showModal}
            title={modal.title}
            label={modal.message}
            labelButton={modal.type === 'success' ? '¡HECHO!' : '¡OK!'}
            onPress={navigateProducts}
          >
            { modal.type === 'success' ? ( <DoneIcon color={'green'} size={50}/> ) : ( <AlertIcon color={'#EBC62A'} size={50} /> )}
          </ModalAlert>
        </View>
      )}
    </Screen>
  )
}