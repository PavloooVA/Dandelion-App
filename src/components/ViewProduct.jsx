import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import Product from './Product'
import { MinusIcon, PlusIcon } from './Icons'

export default function ViewProduct({product}) {

  const [pieces, setPieces] = useState(0)

  return (
    <View className="flex rounded-lg bg-dan-blue-500 p-2 mb-8 w-48">
      <Product product={product}/>
      <View className='flex flex-row bg-white items-center rounded-2xl justify-evenly mx-4'>
        <Pressable
          className="active:opacity-80"
          onPress={() => setPieces(pieces-1)}
          disabled={pieces === 0}
        >
          <MinusIcon size={30} color={'#224c7a'}/>
        </Pressable>
        <Text>{pieces}</Text>
        <Pressable
          className="active:opacity-80"
          onPress={() => setPieces(pieces+1)}
        >
          <PlusIcon size={30} color={'#224c7a'}/>
        </Pressable>
      </View>
    </View>
  )
}