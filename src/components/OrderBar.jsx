import { View, Text } from 'react-native'
import ActionButton from './ActionButton'
import { EmptyIcon, ProductIcon } from './Icons'
import { useRouter } from 'expo-router'

export default function OrderBar({ orderState }) {

  const router = useRouter()
  const { getTotal, getItemCount, clearOrder, orderItems } = orderState

  const total = getTotal()
  const itemCount = getItemCount()

  const handleClearOrder = () => {
    clearOrder()
  }

  const handleViewOrder = () => {
    router.push({
      pathname: '/order',
      params: { orderData: JSON.stringify(orderItems), total: total.toString(), itemCount: itemCount.toString() }
    })
  }

  return (
    <View className="bg-white border-t rounded-xl border-gray-200 px-4 py-2 shadow-lg">
      <View className="flex-row justify-between items-center">
        <View>
          <Text className="text-sm text-gray-600">Total de la orden:</Text>
          <Text className="text-xl font-bold text-dan-blue-600">$ {total}</Text>
        </View>

        <View className="flex-row items-center">
          <ActionButton
            bgColor={'dan-red-600'}
            primary={false}
            onPress={handleClearOrder}
            disabled={total === 0 ? true : false}
          >
            <EmptyIcon color={'#A82D1D'} size={25}/>
          </ActionButton>

          <View className="w-2" />

          <ActionButton
            label={'Ver Orden'}
            bgColor={'dan-blue-600'}
            primary={true}
            onPress={handleViewOrder}
            disabled={total === 0 ? true : false}
          >
            <ProductIcon color={"white"} size={25} className="pr-1"/>
          </ActionButton>
        </View>
      </View>
    </View>
  )
}