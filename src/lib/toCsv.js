import * as FileSystem from 'expo-file-system'
import { StorageAccessFramework } from 'expo-file-system'
import { Platform } from 'react-native'

const generateCSVHeaders = () => {
  return ['Fecha', 'Producto', 'Cantidad', 'Precio Unitario', 'Subtotal', 'Extras', 'Total de la orden'].join(',')
}

const orderToCSVRows = (orderData, totalAmount, extras) => {
  const currentDate = new Date().toLocaleDateString('es-ES')

  const rows = orderData.map((item, index) => {
    const subtotal = (item.price * item.quantity).toFixed(2)
    return [
      index === 0 ? `"${currentDate}"` : '""',
      `"${item.name}"`,
      item.quantity,
      item.price.toFixed(2),
      subtotal,
      index === 0 ? (extras || 0).toFixed(2) : '""',
      index === 0 ? (totalAmount || 0).toFixed(2) : '""'
    ].join(',')
  })

  return rows
}

let selectedDirectoryUri = null
let externalFileUri = null

const saveOrderToCSV = async (orderItems, total, extras) => {
  try {
    
    const fileName = 'ordenes_dandelion.csv'
    const finalTotal = parseFloat(total)
    const finalExtras = parseFloat(extras)

    if (Platform.OS === 'android') {
      let csvContent = ''
      
      if (externalFileUri) {
        try {
          csvContent = await FileSystem.readAsStringAsync(externalFileUri)
        } catch (error) {
          externalFileUri = null
          selectedDirectoryUri = null
        }
      }
      
      if (!externalFileUri) {
        
        const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync()
        
        if (!permissions.granted) {
          return false
        }

        selectedDirectoryUri = permissions.directoryUri

        const fileUri = await StorageAccessFramework.createFileAsync(
          selectedDirectoryUri,
          fileName,
          'text/csv'
        )
        
        externalFileUri = fileUri
        csvContent = generateCSVHeaders() + '\n'
      }

      const newOrderRows = orderToCSVRows(orderItems, finalTotal, finalExtras)
      const newContent = csvContent + newOrderRows.join('\n') + '\n'

      await FileSystem.writeAsStringAsync(externalFileUri, newContent, {
        encoding: FileSystem.EncodingType.UTF8
      })

      return true
    }

    return false

  } catch (error) {
    return false
  }
}

export default saveOrderToCSV