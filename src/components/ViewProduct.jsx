import { useEffect, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import Product from './Product'
import { MinusIcon, PlusIcon } from './Icons'

export default function ViewProduct({product, onQuantityChange, resetQuantity}) {
  const [pieces, setPieces] = useState(0)

  useEffect(() => {
    if(resetQuantity > 0){
      setPieces(0)
    }
  }, [resetQuantity])

  const incrementPieces = () => {
    const newPieces = pieces + 1
    setPieces(newPieces)
    if (onQuantityChange) {
      onQuantityChange(product, newPieces)
    }
  }
  
  const decrementPieces = () => {
    if (pieces > 0) {
      const newPieces = pieces - 1
      setPieces(newPieces)
      if (onQuantityChange) {
        onQuantityChange(product, newPieces)
      }
    }
  }

  return (
    <View className="flex justify-between rounded-lg shadow-2xl border-2 border-white shadow-dan-blue-600 bg-dan-blue-500 p-2 mb-8 w-48">
      <Product product={product}/>
      <View className='flex flex-row bg-white items-center rounded-2xl justify-evenly mx-4'>
        <Pressable
          className={`active:opacity-80 ${ pieces === 0 ? 'opacity-50' : ''}`}
          onPress={decrementPieces}
          disabled={pieces === 0}
        >
          <MinusIcon size={30} color={`${pieces === 0 ? '#9CA3AF' : '#224c7a'}`}/>
        </Pressable>
        <Text className="font-medium text-lg">{pieces}</Text>
        <Pressable
          className="active:opacity-80"
          onPress={incrementPieces}
        >
          <PlusIcon size={30} color={'#224c7a'}/>
        </Pressable>
      </View>
    </View>
  )
}