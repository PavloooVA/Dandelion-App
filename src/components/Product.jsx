import { useState } from 'react'
import { View, Text, Image } from 'react-native'
import LoadIndicator from './LoadIndicator'

export default function Product({product}) {

  const [loading, setLoading] = useState(false)

  const ImageLoadStart = () => {
    setLoading(true)
  }

  const ImageLoadEnd = () => {
    setLoading(false)
  }

  return (
    <View className="flex items-center">

      { product.image ? (
        <Image
          source={{uri: product.image}}
          resizeMode='cover'
          className='w-40 h-40 rounded-md shadow-xl shadow-white'
          onLoadStart={ImageLoadStart}
          onLoadEnd={ImageLoadEnd}
      />
      ) : (
        <Image
          source={require('../../assets/default-image.jpg')}
          resizeMode='cover'
          className='w-40 h-40 rounded-md shadow-xl shadow-white'
      />
      )}

      { loading && (
        <LoadIndicator color={'#224c7a'}/>
      )}
      <Text className='py-2 text-white font-bold text-center'>{product.name}</Text>
      <Text className='py-2 text-white'>Precio: $ {product.price}</Text>
    </View>
  )
}