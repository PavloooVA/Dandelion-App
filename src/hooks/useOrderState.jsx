import { useState, useCallback } from "react"

export const useOrderState = () => {
  const [orderItems, setOrderItems] = useState([])
  const [resetQuantity, setResetQuantity] = useState(0)

  const addToOrder = useCallback((product, quantity) => {
    setOrderItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.id === product.id)
      
      if (existingIndex >= 0) {
        if (quantity > 0) {
          const newItems = [...prevItems]
          newItems[existingIndex] = { ...product, quantity }
          return newItems
        } else {
          return prevItems.filter((_, index) => index !== existingIndex)
        }
      } else if (quantity > 0) {
        return [...prevItems, { ...product, quantity }]
      }
      
      return prevItems
    })
  }, [])

  const removeFromOrder = useCallback((productId) => {
    setOrderItems(prevItems => prevItems.filter(item => item.id !== productId))
  }, [])

  const clearOrder = useCallback(() => {
    setOrderItems([]);
    setResetQuantity(prev => prev + 1)
  }, [])

  const getTotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getItemCount = () => {
    return orderItems.reduce((count, item) => count + item.quantity, 0)
  }

  return {
    orderItems,
    resetQuantity,
    addToOrder,
    removeFromOrder,
    clearOrder,
    getTotal,
    getItemCount
  }
}