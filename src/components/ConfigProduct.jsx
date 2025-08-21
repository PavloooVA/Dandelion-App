import { View, Text, Pressable } from 'react-native'
import React from 'react'
import Product from './Product'
import { Link } from 'expo-router'

export default function ConfigProduct({product}) {
  return (
    <Link href={`/${product.id}`} asChild>
      <Pressable 
        className="active:opacity-80 flex rounded-lg bg-dan-blue-500 p-2 mb-8 w-48" 
      >
        <Product product={product}/>
      </Pressable>
    </Link>
  )
}