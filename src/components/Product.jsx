import { View, Text, Image, ActivityIndicator } from 'react-native'
import { useState } from 'react'
import LoadIndicator from './LoadIndicator';

export default function Product({product}) {

  const [imageLoading, setImageLoading] = useState(false)
  
  return (
    <View className="flex items-center">
      <View className="w-40 h-40 rounded-md overflow-hidden shadow-xl shadow-white">
        {!imageLoading && product.image && (
          <View className="w-40 h-40 justify-center items-center bg-gray-200">
            <LoadIndicator color={'#224c7a'}/>
          </View>
        )}
        
        {product.image ? (
          <Image
            source={{uri: product.image}}
            resizeMode='cover'
            className='w-40 h-40 rounded-md'
            onLoad={() => {setImageLoading(true)}}
            onError={() => {setImageLoading(true)}}
          />
        ) : (
          <Image
            source={require('../../assets/default-image.jpg')}
            resizeMode='cover'
            className='w-40 h-40 rounded-md'
          />
        )}
      </View>
      
      <Text className='py-2 text-white font-bold text-center'>{product.name}</Text>
      <Text className='py-2 text-white'>Precio: $ {product.price}</Text>
    </View>
  )
}