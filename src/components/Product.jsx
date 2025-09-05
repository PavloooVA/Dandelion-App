import { View, Text, Image } from 'react-native'

export default function Product({product}) {
  return (
    <View className="flex items-center">

      { product.image ? (
        <Image
          source={{uri: product.image}}
          resizeMode='cover'
          className='w-40 h-40 rounded-md shadow-xl shadow-white'
      />
      ) : (
        <Image
          source={require('../../assets/default-image.jpg')}
          resizeMode='cover'
          className='w-40 h-40 rounded-md shadow-xl shadow-white'
      />
      )}
      <Text className='py-2 text-white font-bold text-center'>{product.name}</Text>
      <Text className='py-2 text-white'>Precio: $ {product.price}</Text>
    </View>
  )
}