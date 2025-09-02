import * as FileSystem from 'expo-file-system'

const generateCSVHeaders = () => {
  return ['Fecha', 'Producto', 'Cantidad', 'Precio Unitario', 'Subtotal', 'Total de la orden'].join(',')
}

const orderToCSVRows = (orderData, totalAmount) => {
  const currentDate = new Date().toLocaleDateString('es-ES')

  const rows = orderData.map((item, index) => {
    const subtotal = (item.price * item.quantity).toFixed(2);
    return [
      index === 0 ? `"${currentDate}"` : '""',
      `"${item.name}"`,
      item.quantity,
      item.price.toFixed(2),
      subtotal,
      index === 0 ? totalAmount.toFixed(2) : '""'
    ].join(',')
  })

  return rows

}

const saveOrderToCSV = async (orderItems, total) => {
  try {
    const folderName = 'DandelionOrders'
    const folderPath = FileSystem.documentDirectory + folderName + '/'
    
    const folderInfo = await FileSystem.getInfoAsync(folderPath)
    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folderPath, { intermediates: true })
      console.log(`Carpeta creada: ${folderPath}`)
    }

    const fileName = 'ordenes_dandelion.csv'
    const filePath = folderPath + fileName

    const fileInfo = await FileSystem.getInfoAsync(filePath)
    let csvContent = ''

    if (!fileInfo.exists) {
      csvContent = generateCSVHeaders() + '\n'
    } else {
      csvContent = await FileSystem.readAsStringAsync(filePath)
    }

    const newOrderRows = orderToCSVRows(orderItems, total)

    const newContent = csvContent + newOrderRows.join('\n') + '\n'

    await FileSystem.writeAsStringAsync(filePath, newContent, {
      encoding: FileSystem.EncodingType.UTF8
    })

    return true

  } catch (error) {
    console.log(error);
    
    return false
  }
}

export default saveOrderToCSV